'use server';
/**
 * @fileOverview A Genkit flow that generates concise positive, negative, neutral, and overall summaries
 * from a collection of product/service reviews.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const ReviewSummaryGenerationInputSchema = z.object({
  productName: z
    .string()
    .trim()
    .min(1, 'Product name is required.')
    .describe('The name of the product or service being reviewed.'),
  reviews: z
    .array(z.string().trim().min(1))
    .min(1, 'At least one non-empty review is required.')
    .describe('An array of customer review texts.'),
});
export type ReviewSummaryGenerationInput = z.infer<
  typeof ReviewSummaryGenerationInputSchema
>;

const ReviewSummaryGenerationOutputSchema = z.object({
  positiveSummary: z
    .string()
    .describe('A concise summary of the positive aspects from the reviews.'),
  negativeSummary: z
    .string()
    .describe('A concise summary of the negative aspects from the reviews.'),
  neutralSummary: z
    .string()
    .describe('A concise summary of the neutral or mixed aspects from the reviews.'),
  overallSummary: z
    .string()
    .describe('A concise overall summary encompassing all sentiments from the reviews.'),
});
export type ReviewSummaryGenerationOutput = z.infer<
  typeof ReviewSummaryGenerationOutputSchema
>;

export async function generateReviewSummary(
  input: ReviewSummaryGenerationInput
): Promise<ReviewSummaryGenerationOutput> {
  const validated = ReviewSummaryGenerationInputSchema.parse(input);
  return reviewSummaryGenerationFlow(validated);
}

const prompt = ai.definePrompt({
  name: 'reviewSummaryGenerationPrompt',
  input: { schema: ReviewSummaryGenerationInputSchema },
  output: { schema: ReviewSummaryGenerationOutputSchema },
  prompt: `You are an expert review summarization AI. Your task is to analyze a collection of reviews for a product or service and generate four distinct summaries:
1. A positive summary highlighting the main positive points.
2. A negative summary highlighting the main negative points.
3. A neutral summary highlighting any mixed or neutral feedback.
4. An overall summary combining the key takeaways from all sentiments.

The summaries should be concise, objective, and based strictly on the provided reviews.

Product/Service: {{{productName}}}

Reviews:
{{#each reviews}}
- {{{this}}}
{{/each}}

Generate the summaries in JSON format as specified by the output schema.`,
});

const reviewSummaryGenerationFlow = ai.defineFlow(
  {
    name: 'reviewSummaryGenerationFlow',
    inputSchema: ReviewSummaryGenerationInputSchema,
    outputSchema: ReviewSummaryGenerationOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    if (!output) {
      throw new Error('Review summary generation flow returned an empty structured response.');
    }
    return output;
  }
);
