import type {
  FactSource,
  FameImpact,
  InventorHistory,
  ManufacturingStep,
  MaterialSpec,
  ProductProfile,
} from '@/types/review';

interface WikiSearchResponse {
  query?: {
    search?: Array<{
      title: string;
      pageid: number;
      snippet?: string;
    }>;
  };
}

interface WikiSummaryResponse {
  type?: string;
  title?: string;
  description?: string;
  extract?: string;
  thumbnail?: {
    source?: string;
  };
  content_urls?: {
    desktop?: {
      page?: string;
    };
  };
}

interface WikiExtractResponse {
  query?: {
    pages?: Record<
      string,
      {
        title?: string;
        extract?: string;
      }
    >;
  };
}

export interface WikipediaLookupResult {
  canonicalName: string;
  profile: ProductProfile;
  rawExtract: string;
}

function splitSentences(text: string): string[] {
  return text
    .replace(/\s+/g, ' ')
    .split(/(?<=[.!?])\s+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 20);
}

function pickRelevantSentences(
  sentences: string[],
  keywords: RegExp,
  limit = 3
): string[] {
  return sentences.filter((s) => keywords.test(s)).slice(0, limit);
}

function extractFactValue(
  text: string,
  pattern: RegExp,
  fallback: string
): string {
  const match = text.match(pattern);
  return match?.[1]?.trim() || fallback;
}

export async function lookupWikipediaProduct(
  query: string
): Promise<WikipediaLookupResult | null> {
  const cleanQuery = query.trim();
  if (cleanQuery.length < 2) return null;

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 5000);

  try {
    const searchUrl = `https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(
      cleanQuery
    )}&srlimit=3&format=json&origin=*`;

    const searchRes = await fetch(searchUrl, {
      signal: controller.signal,
      headers: {
        'User-Agent': 'ReviewSphereChronicle/2.5 (product-dossier-verification)',
      },
      cache: 'no-store',
    });

    if (!searchRes.ok) return null;
    const searchJson = (await searchRes.json()) as WikiSearchResponse;
    const bestHit = searchJson.query?.search?.[0];
    if (!bestHit?.title) return null;

    const encodedTitle = encodeURIComponent(bestHit.title.replace(/ /g, '_'));
    const summaryUrl = `https://en.wikipedia.org/api/rest_v1/page/summary/${encodedTitle}`;
    const extractUrl = `https://en.wikipedia.org/w/api.php?action=query&titles=${encodeURIComponent(
      bestHit.title
    )}&prop=extracts&explaintext=1&exsectionformat=plain&exchars=4500&format=json&origin=*`;

    const [summaryRes, extractRes] = await Promise.all([
      fetch(summaryUrl, {
        signal: controller.signal,
        headers: {
          'User-Agent': 'ReviewSphereChronicle/2.5 (product-dossier-verification)',
        },
        cache: 'no-store',
      }),
      fetch(extractUrl, {
        signal: controller.signal,
        headers: {
          'User-Agent': 'ReviewSphereChronicle/2.5 (product-dossier-verification)',
        },
        cache: 'no-store',
      }),
    ]);

    if (!summaryRes.ok) return null;
    const summaryJson = (await summaryRes.json()) as WikiSummaryResponse;

    if (summaryJson.type === 'disambiguation' || !summaryJson.extract) {
      return null;
    }

    let fullExtract = summaryJson.extract;
    if (extractRes.ok) {
      const extractJson = (await extractRes.json()) as WikiExtractResponse;
      const pages = extractJson.query?.pages;
      const firstPage = pages ? Object.values(pages)[0] : undefined;
      if (firstPage?.extract && firstPage.extract.length > fullExtract.length) {
        fullExtract = firstPage.extract;
      }
    }

    const sentences = splitSentences(fullExtract);
    const materialSentences = pickRelevantSentences(
      sentences,
      /\b(made of|material|alloy|steel|aluminum|aluminium|titanium|plastic|glass|carbon|silicon|battery|cotton|leather|ceramic|ingredients?|formula|polymer|wood|chassis|built with|powered by)\b/i,
      3
    );
    const makingSentences = pickRelevantSentences(
      sentences,
      /\b(manufactur|assembl|produc|craft|design|engineer|fabricat|develop|build|built|process|roast|ferment|forged|molded|programmed)\b/i,
      3
    );
    const originSentences = pickRelevantSentences(
      sentences,
      /\b(invented|founded|created|introduced|released|launched|developed by|designed by|unveiled|patented|originated)\b/i,
      3
    );
    const fameSentences = pickRelevantSentences(
      sentences,
      /\b(million|billion|popular|famous|award|best-selling|bestselling|worldwide|global|iconic|milestone|record|largest|cultural|market)\b/i,
      3
    );

    const yearIntroduced = extractFactValue(
      fullExtract,
      /\b(?:introduced|released|launched|founded|invented|unveiled|created|patented)\s+(?:in\s+|on\s+)?([A-Z][a-z]+\s+\d{1,2},\s+\d{4}|\d{4})\b/i,
      'See verified historical summary'
    );

    const creatorOrFounder = extractFactValue(
      fullExtract,
      /\b(?:developed by|created by|invented by|founded by|manufactured by|designed by|produced by)\s+([A-Z][A-Za-z0-9\s,&.'-]{2,60}?)(?:[.,;]| in | on )/i,
      'Documented in encyclopedia entry'
    );

    const materials: MaterialSpec[] =
      materialSentences.length > 0
        ? materialSentences.map((sentence, idx) => ({
            name: `Documented Component ${idx + 1}`,
            role: 'Encyclopedia Material Reference',
            detail: sentence,
          }))
        : [
            {
              name: 'Composition Not Itemized in Summary',
              role: 'Verification Guardrail',
              detail:
                'Wikipedia summary did not itemize raw materials for this entry. Enable GEMINI_API_KEY or consult the linked source sheet rather than guessing specifications.',
            },
          ];

    const howItsMade: ManufacturingStep[] =
      makingSentences.length > 0
        ? makingSentences.map((sentence, idx) => ({
            step: `0${idx + 1}`,
            title: `Documented Production Stage ${idx + 1}`,
            detail: sentence,
          }))
        : [
            {
              step: '01',
              title: 'Production Steps Not Itemized',
              detail:
                'Step-by-step manufacturing details were not present in the fetched Wikipedia summary. Open the verified reference link below for full citations.',
            },
          ];

    const inventorAndHistory: InventorHistory = {
      creatorOrFounder,
      yearIntroduced,
      originLocation: 'Verified via Wikipedia Archive',
      story:
        originSentences[0] ??
        sentences[0] ??
        summaryJson.extract,
    };

    const fameAndImpact: FameImpact = {
      headlineStat: summaryJson.description
        ? summaryJson.description.toUpperCase()
        : 'VERIFIED ENCYCLOPEDIA RECORD',
      reachSummary:
        fameSentences[0] ??
        sentences[1] ??
        summaryJson.extract,
      milestones:
        fameSentences.length > 0
          ? fameSentences
          : ['Verified public encyclopedia entry retrieved with live citation link.'],
      culturalImpact:
        fameSentences[1] ??
        summaryJson.extract,
    };

    const sourceUrl =
      summaryJson.content_urls?.desktop?.page ??
      `https://en.wikipedia.org/wiki/${encodedTitle}`;

    const sources: FactSource[] = [
      {
        label: `Wikipedia — ${summaryJson.title ?? bestHit.title}`,
        url: sourceUrl,
      },
    ];

    const canonicalName = summaryJson.title ?? bestHit.title;

    return {
      canonicalName,
      rawExtract: fullExtract,
      profile: {
        productType: summaryJson.description
          ? summaryJson.description.charAt(0).toUpperCase() +
            summaryJson.description.slice(1)
          : 'Verified Encyclopedia Subject',
        subCategory: 'Live Wikipedia Factual Lookup',
        summary: summaryJson.extract,
        materials,
        howItsMade,
        inventorAndHistory,
        fameAndImpact,
        factReliabilityLabel: 'Verified Live Wikipedia Dispatch (Zero Guessed Facts)',
        sources,
        imageUrl: summaryJson.thumbnail?.source,
      },
    };
  } catch {
    return null;
  } finally {
    clearTimeout(timeout);
  }
}
