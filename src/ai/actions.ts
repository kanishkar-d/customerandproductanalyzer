'use server';

import { z } from 'zod';
import { isGeminiConfigured } from '@/ai/genkit';
import { aiTopicMining } from '@/ai/flows/ai-topic-mining';
import { businessConsultantInsights } from '@/ai/flows/business-consultant-insights';
import { conversationalReviewAssistant } from '@/ai/flows/conversational-review-assistant';
import { generateReviewSummary } from '@/ai/flows/review-summary-generation';
import { extractProductDossier } from '@/ai/flows/product-dossier';
import { lookupWikipediaProduct } from '@/lib/wiki-lookup';
import {
  answerQuestionLocally,
  buildAnalysisFromSeed,
  buildAnalysisFromWikipedia,
  buildNotFoundAnalysis,
  findProductSeed,
} from '@/lib/review-engine';
import type { ProductAnalysis, ProductProfile, ReviewItem } from '@/types/review';

const AnalyzeProductInputSchema = z.object({
  query: z.string().trim().min(1, 'Please enter a product, brand, or invention.'),
});

const AskAssistantInputSchema = z.object({
  productName: z.string().trim().min(1),
  question: z.string().trim().min(1, 'Question cannot be empty.'),
  reviews: z.array(
    z.object({
      id: z.string(),
      source: z.enum(['Google', 'Reddit', 'Amazon', 'App Store']),
      author: z.string(),
      timestamp: z.string(),
      rating: z.number(),
      text: z.string(),
      sentiment: z.enum([
        'Very Positive',
        'Positive',
        'Neutral',
        'Negative',
        'Very Negative',
      ]),
      emotion: z.enum([
        'Excited',
        'Satisfied',
        'Mixed',
        'Disappointed',
        'Frustrated',
      ]),
      verifiedHuman: z.boolean(),
    })
  ),
  profileSummary: z.string().optional(),
  history: z
    .array(
      z.object({
        role: z.enum(['user', 'assistant']),
        content: z.string(),
      })
    )
    .optional(),
});

export async function analyzeProductAction(
  query: string
): Promise<ProductAnalysis> {
  const parsed = AnalyzeProductInputSchema.safeParse({ query });
  if (!parsed.success) {
    return buildNotFoundAnalysis(query || 'Unknown Query');
  }

  const normalizedQuery = parsed.data.query;
  const seed = findProductSeed(normalizedQuery);

  if (seed) {
    const baseline = buildAnalysisFromSeed(seed);
    const reviewTexts = baseline.reviews.map((r) => `[${r.source}] ${r.text}`);

    if (!isGeminiConfigured() || reviewTexts.length === 0) {
      return baseline;
    }

    const [summaryRes, topicsRes, consultantRes] = await Promise.allSettled([
      generateReviewSummary({
        productName: baseline.productName,
        reviews: reviewTexts,
      }),
      aiTopicMining({
        reviews: reviewTexts,
      }),
      businessConsultantInsights({
        productName: baseline.productName,
        reviews: reviewTexts,
      }),
    ]);

    let usedLiveAi = false;
    if (summaryRes.status === 'fulfilled') {
      baseline.summaries = summaryRes.value;
      usedLiveAi = true;
    }
    if (topicsRes.status === 'fulfilled' && topicsRes.value.topics.length > 0) {
      baseline.topics = topicsRes.value.topics.slice(0, 5);
      usedLiveAi = true;
    }
    if (consultantRes.status === 'fulfilled') {
      baseline.consultantInsights = consultantRes.value;
      usedLiveAi = true;
    }

    baseline.engineMode = usedLiveAi ? 'gemini-ai' : 'curated-archive';
    return baseline;
  }

  // Live Wikipedia lookup for any product outside our curated catalog
  const wikiResult = await lookupWikipediaProduct(normalizedQuery);
  if (!wikiResult) {
    return buildNotFoundAnalysis(normalizedQuery);
  }

  const wikiAnalysis = buildAnalysisFromWikipedia(
    wikiResult.canonicalName,
    wikiResult.profile
  );

  if (isGeminiConfigured()) {
    try {
      const dossier = await extractProductDossier({
        productName: wikiResult.canonicalName,
        referenceText: wikiResult.rawExtract,
      });

      wikiAnalysis.productProfile = {
        ...wikiAnalysis.productProfile,
        ...dossier,
        factReliabilityLabel:
          'Verified Wikipedia Source + Gemini 2.5 Grounded Extraction',
      };
      wikiAnalysis.category = dossier.productType;
      wikiAnalysis.engineMode = 'gemini-ai';
    } catch {
      // Retain clean Wikipedia-verified profile if Gemini fails
    }
  }

  return wikiAnalysis;
}

export async function askAssistantAction(input: {
  productName: string;
  question: string;
  reviews: ReviewItem[];
  profile?: ProductProfile;
  history?: Array<{ role: 'user' | 'assistant'; content: string }>;
}): Promise<{ answer: string; mode: 'gemini-ai' | 'local-engine' }> {
  const parsed = AskAssistantInputSchema.safeParse({
    ...input,
    profileSummary: input.profile
      ? [
          `Product Type: ${input.profile.productType}`,
          `Materials: ${input.profile.materials.map((m) => `${m.name} (${m.role})`).join('; ')}`,
          `Creator: ${input.profile.inventorAndHistory.creatorOrFounder} (${input.profile.inventorAndHistory.yearIntroduced})`,
          `Fame: ${input.profile.fameAndImpact.headlineStat} — ${input.profile.fameAndImpact.reachSummary}`,
        ].join('\n')
      : undefined,
  });

  if (!parsed.success) {
    return {
      answer: 'Please enter a valid question before sending.',
      mode: 'local-engine',
    };
  }

  const { productName, question, reviews, history, profileSummary } = parsed.data;

  if (!isGeminiConfigured()) {
    return {
      answer: answerQuestionLocally(
        question,
        productName,
        reviews,
        input.profile
      ),
      mode: 'local-engine',
    };
  }

  const recentContext = (history ?? [])
    .slice(-4)
    .map((m) => `${m.role.toUpperCase()}: ${m.content}`)
    .join('\n');

  const reviewLines =
    reviews.length > 0
      ? reviews
          .map(
            (r) => `[${r.source} | ${r.sentiment} | ${r.rating}/5] ${r.text}`
          )
          .join('\n')
      : 'No individual customer review texts retrieved.';

  const combinedCorpus = profileSummary
    ? `VERIFIED PRODUCT DOSSIER:\n${profileSummary}\n\nCUSTOMER REVIEWS:\n${reviewLines}`
    : reviewLines;

  const combinedQuestion = recentContext
    ? `Conversation context:\n${recentContext}\n\nCurrent question about ${productName}: ${question}`
    : `Product: ${productName}\nQuestion: ${question}`;

  try {
    const response = await conversationalReviewAssistant({
      question: combinedQuestion,
      reviewData: combinedCorpus,
    });

    return {
      answer: response.answer,
      mode: 'gemini-ai',
    };
  } catch {
    return {
      answer: answerQuestionLocally(
        question,
        productName,
        reviews,
        input.profile
      ),
      mode: 'local-engine',
    };
  }
}
