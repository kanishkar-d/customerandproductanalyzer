import { PRODUCT_SEEDS, type ProductSeed } from '@/data/products';
import type {
  BrandHealth,
  ConsultantInsights,
  DnaMetric,
  ProductAnalysis,
  ProductProfile,
  ReviewItem,
  ReviewSummaries,
  SentimentBucket,
} from '@/types/review';

export function formatIstTimestamp(date = new Date()): string {
  return (
    new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      dateStyle: 'medium',
      timeStyle: 'short',
    }).format(date) + ' IST'
  );
}

export function findProductSeed(query: string): ProductSeed | undefined {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return undefined;

  return PRODUCT_SEEDS.find(
    (seed) =>
      seed.name.toLowerCase() === normalized ||
      seed.aliases.some(
        (alias) => normalized === alias || normalized.includes(alias)
      )
  );
}

export function computeSentimentBuckets(
  reviews: ReviewItem[]
): SentimentBucket[] {
  if (reviews.length === 0) {
    return [
      { name: 'Very Pos', value: 0, color: '#1d3557' },
      { name: 'Positive', value: 0, color: '#457b9d' },
      { name: 'Neutral', value: 0, color: '#787064' },
      { name: 'Negative', value: 0, color: '#c1666b' },
      { name: 'Very Neg', value: 0, color: '#9b2226' },
    ];
  }

  const total = reviews.length;
  const counts = {
    'Very Positive': 0,
    Positive: 0,
    Neutral: 0,
    Negative: 0,
    'Very Negative': 0,
  };

  for (const r of reviews) {
    counts[r.sentiment] += 1;
  }

  // Print-ink broadsheet palette (Slate Blue -> Sepia -> Editorial Crimson)
  const raw = [
    { name: 'Very Pos', count: counts['Very Positive'], color: '#1d3557' },
    { name: 'Positive', count: counts.Positive, color: '#457b9d' },
    { name: 'Neutral', count: counts.Neutral, color: '#787064' },
    { name: 'Negative', count: counts.Negative, color: '#c1666b' },
    { name: 'Very Neg', count: counts['Very Negative'], color: '#9b2226' },
  ];

  const rounded = raw.map((bucket) => ({
    name: bucket.name,
    value: Math.round((bucket.count / total) * 100),
    color: bucket.color,
  }));

  const sum = rounded.reduce((acc, b) => acc + b.value, 0);
  if (sum !== 100) {
    const maxIdx = rounded.reduce(
      (bestIdx, item, idx, arr) =>
        item.value > arr[bestIdx].value ? idx : bestIdx,
      0
    );
    rounded[maxIdx].value = Math.max(0, rounded[maxIdx].value + (100 - sum));
  }

  return rounded;
}

function gradeFromScore(score: number): { grade: string; health: BrandHealth } {
  if (score >= 4.4) return { grade: 'A+', health: 'Peak' };
  if (score >= 4.0) return { grade: 'A-', health: 'High' };
  if (score >= 3.6) return { grade: 'B+', health: 'High' };
  if (score >= 3.1) return { grade: 'B-', health: 'Watch' };
  return { grade: 'C', health: 'At Risk' };
}

export function buildLocalSummaries(
  productName: string,
  reviews: ReviewItem[]
): ReviewSummaries {
  if (reviews.length === 0) {
    return {
      positiveSummary:
        'No live review sample texts were fetched for this entry.',
      negativeSummary:
        'No negative customer review texts are loaded for this entry.',
      neutralSummary:
        'Enable live review APIs or inspect a curated archive edition to view platform reviews.',
      overallSummary: `Encyclopedia profile verified for ${productName}. Individual consumer review texts are not included in the public Wikipedia dataset.`,
    };
  }

  const positives = reviews.filter(
    (r) => r.sentiment === 'Very Positive' || r.sentiment === 'Positive'
  );
  const negatives = reviews.filter(
    (r) => r.sentiment === 'Very Negative' || r.sentiment === 'Negative'
  );
  const neutrals = reviews.filter((r) => r.sentiment === 'Neutral');

  return {
    positiveSummary:
      positives[0]?.text ??
      `Customers consistently highlight strong core quality and smooth execution in ${productName}.`,
    negativeSummary:
      negatives[0]?.text ??
      `A smaller segment flags occasional pricing friction and slower support resolution for ${productName}.`,
    neutralSummary:
      neutrals[0]?.text ??
      `Mixed reviewers describe ${productName} as dependable overall while noting room for finer polish.`,
    overallSummary: `Across ${reviews.length} representative multi-platform dispatches for ${productName}, ${positives.length} express favorable sentiment, ${neutrals.length} remain mixed, and ${negatives.length} surface specific pain points.`,
  };
}

export function buildLocalConsultantInsights(
  seed: ProductSeed,
  sentimentScore: number
): ConsultantInsights {
  const sortedDna = [...seed.dnaMetrics].sort((a, b) => b.score - a.score);
  const topMetric = sortedDna[0];
  const secondMetric = sortedDna[1];
  const weakMetric = sortedDna[sortedDna.length - 1];
  const topAlert = seed.viralAlerts[0];

  return {
    strengths: [
      `${topMetric.metric} leads all dimensions (${topMetric.score}/100), anchoring customer advocacy.`,
      `${secondMetric.metric} scores ${secondMetric.score}/100 and drives organic recommendations across Reddit and Google.`,
      `Primary discussion theme "${seed.topics[0]?.topic ?? 'Core Experience'}" shows strong positive signal density.`,
    ],
    weaknesses: [
      `${weakMetric.metric} lags behind peers at ${weakMetric.score}/100, dragging overall sentiment (${sentimentScore.toFixed(1)}/5.0).`,
      topAlert
        ? `${topAlert.title}: ${topAlert.detail}`
        : `Recurring friction around response times and pricing value perception.`,
    ],
    recommendations: [
      `Prioritize engineering & support SLAs targeting ${weakMetric.metric.toLowerCase()} to convert neutral reviewers into promoters.`,
      `Publish transparent mitigation notes for "${topAlert?.title ?? 'top friction drivers'}" to reverse negative social velocity.`,
      `Amplify verified customer stories around ${topMetric.metric.toLowerCase()} in product documentation.`,
    ],
  };
}

export function buildAnalysisFromSeed(seed: ProductSeed): ProductAnalysis {
  const verifiedCount = seed.reviews.filter((r) => r.verifiedHuman).length;
  const authenticityScore = Math.round(
    (verifiedCount / Math.max(seed.reviews.length, 1)) * 100
  );

  const avgRating =
    seed.reviews.reduce((sum, r) => sum + r.rating, 0) /
    Math.max(seed.reviews.length, 1);
  const sentimentScore = Number(avgRating.toFixed(1));
  const { grade, health } = gradeFromScore(sentimentScore);

  const sentimentDistribution = computeSentimentBuckets(seed.reviews);
  const excitementShare = sentimentDistribution[0]?.value ?? 0;
  const frustrationShare = sentimentDistribution[4]?.value ?? 0;
  const now = new Date();

  return {
    found: true,
    productName: seed.name,
    category: seed.category,
    overallGrade: grade,
    totalReviewsAnalyzed: seed.totalReviewsAnalyzed,
    platformsCount: seed.platformsCount,
    authenticityScore,
    botFilteredCount: seed.botFilteredCount,
    sentimentScore,
    brandHealth: health,
    excitementShare,
    frustrationShare,
    dnaMetrics: seed.dnaMetrics,
    sentimentDistribution,
    topics: seed.topics,
    viralAlerts: seed.viralAlerts,
    summaries: buildLocalSummaries(seed.name, seed.reviews),
    consultantInsights: buildLocalConsultantInsights(seed, sentimentScore),
    reviews: seed.reviews,
    productProfile: seed.profile,
    engineMode: 'curated-archive',
    reviewDataStatus: 'curated-sample',
    fetchedAtIst: formatIstTimestamp(now),
    generatedAt: now.toISOString(),
  };
}

export function buildAnalysisFromWikipedia(
  canonicalName: string,
  profile: ProductProfile
): ProductAnalysis {
  const now = new Date();
  const emptyDna: DnaMetric[] = [
    { metric: 'Performance', score: 0 },
    { metric: 'Reliability', score: 0 },
    { metric: 'Value', score: 0 },
    { metric: 'Innovation', score: 0 },
    { metric: 'Support', score: 0 },
  ];

  return {
    found: true,
    productName: canonicalName,
    category: profile.productType,
    overallGrade: 'N/A',
    totalReviewsAnalyzed: 0,
    platformsCount: profile.sources.length,
    authenticityScore: 0,
    botFilteredCount: 0,
    sentimentScore: 0,
    brandHealth: 'Watch',
    excitementShare: 0,
    frustrationShare: 0,
    dnaMetrics: emptyDna,
    sentimentDistribution: computeSentimentBuckets([]),
    topics: [],
    viralAlerts: [],
    summaries: buildLocalSummaries(canonicalName, []),
    consultantInsights: {
      strengths: [
        `Verified encyclopedia record retrieved for "${canonicalName}".`,
        profile.fameAndImpact.reachSummary,
      ],
      weaknesses: [
        'Live consumer review scraping requires an external product-review API key; zero fake reviews were invented.',
      ],
      recommendations: [
        'Inspect Pages 1–3 for verified product type, materials, manufacturing steps, inventor history, and cultural fame.',
        'Search a featured archive product (e.g. iPhone 15 Pro, Tesla Model 3, Sony WH-1000XM5) to explore full multi-platform sentiment telemetry.',
      ],
    },
    reviews: [],
    productProfile: profile,
    engineMode: 'wikipedia-verified',
    reviewDataStatus: 'unavailable-for-live-lookup',
    fetchedAtIst: formatIstTimestamp(now),
    generatedAt: now.toISOString(),
  };
}

export function buildNotFoundAnalysis(query: string): ProductAnalysis {
  const now = new Date();
  const clean = query.trim();

  return {
    found: false,
    productName: clean,
    category: 'Unverified Query',
    overallGrade: '—',
    totalReviewsAnalyzed: 0,
    platformsCount: 0,
    authenticityScore: 0,
    botFilteredCount: 0,
    sentimentScore: 0,
    brandHealth: 'Watch',
    excitementShare: 0,
    frustrationShare: 0,
    dnaMetrics: [
      { metric: 'Performance', score: 0 },
      { metric: 'Reliability', score: 0 },
      { metric: 'Value', score: 0 },
      { metric: 'Innovation', score: 0 },
      { metric: 'Support', score: 0 },
    ],
    sentimentDistribution: computeSentimentBuckets([]),
    topics: [],
    viralAlerts: [],
    summaries: {
      positiveSummary: 'No verified record available.',
      negativeSummary: 'No verified record available.',
      neutralSummary: 'No verified record available.',
      overallSummary: `No verified product or encyclopedia record was found for "${clean}". Rather than inventing materials, inventors, or reviews, the Press Desk has flagged this query for correction.`,
    },
    consultantInsights: {
      strengths: [],
      weaknesses: [
        `No matching verified record for "${clean}" in curated archives or live Wikipedia lookup.`,
      ],
      recommendations: [
        'Verify product spelling (e.g., "Dyson V15", "Sony WH-1000XM5", "Rolex Submariner") or select a Featured Edition from the Front Page.',
      ],
    },
    reviews: [],
    productProfile: {
      productType: 'Unverified / Not Found',
      subCategory: 'Zero-Fabrication Guardrail Active',
      summary: `No verified dossier could be retrieved for "${clean}".`,
      materials: [],
      howItsMade: [],
      inventorAndHistory: {
        creatorOrFounder: 'Not verified',
        yearIntroduced: 'Not verified',
        originLocation: 'Not verified',
        story: 'No verified record located.',
      },
      fameAndImpact: {
        headlineStat: 'RECORD NOT FOUND',
        reachSummary: 'No verified record located.',
        milestones: [],
        culturalImpact: 'No verified record located.',
      },
      factReliabilityLabel: 'Strict Accuracy Guard — Zero Invented Data',
      sources: [],
    },
    engineMode: 'curated-archive',
    reviewDataStatus: 'unavailable-for-live-lookup',
    fetchedAtIst: formatIstTimestamp(now),
    generatedAt: now.toISOString(),
  };
}

export function answerQuestionLocally(
  question: string,
  productName: string,
  reviews: ReviewItem[],
  profile?: ProductProfile
): string {
  const qLower = question.toLowerCase();

  // First check if user is asking about materials, inventor, making, or fame!
  if (
    profile &&
    /\b(material|made of|alloy|build|composition|ingredients?)\b/i.test(qLower)
  ) {
    if (profile.materials.length > 0) {
      return `Materials & composition for ${productName}:\n${profile.materials
        .slice(0, 3)
        .map((m) => `• ${m.name} (${m.role}): ${m.detail}`)
        .join('\n')}`;
    }
  }

  if (
    profile &&
    /\b(invent|creator|founder|who made|origin|history|when)\b/i.test(qLower)
  ) {
    return `Origin & Creator of ${productName}:\n• Creator/Brand: ${profile.inventorAndHistory.creatorOrFounder}\n• Introduced: ${profile.inventorAndHistory.yearIntroduced} (${profile.inventorAndHistory.originLocation})\n• ${profile.inventorAndHistory.story}`;
  }

  if (
    profile &&
    /\b(how .* made|manufactur|process|craft|built|assembled)\b/i.test(qLower)
  ) {
    if (profile.howItsMade.length > 0) {
      return `How ${productName} is made:\n${profile.howItsMade
        .map((s) => `• Step ${s.step} — ${s.title}: ${s.detail}`)
        .join('\n')}`;
    }
  }

  if (
    profile &&
    /\b(famous|fame|popular|milestone|impact|why known)\b/i.test(qLower)
  ) {
    return `Why ${productName} is famous (${profile.fameAndImpact.headlineStat}):\n${profile.fameAndImpact.reachSummary}`;
  }

  if (reviews.length === 0) {
    return `No customer review texts are loaded for ${productName}. Try asking about its materials, creator/inventor, manufacturing process, or fame!`;
  }

  const tokens = qLower
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter(
      (w) =>
        w.length >= 3 &&
        ![
          'what',
          'when',
          'where',
          'which',
          'about',
          'with',
          'this',
          'that',
          'does',
          'have',
          'they',
          'from',
          'reviews',
          'people',
        ].includes(w)
    );

  const scored = reviews
    .map((review) => {
      const lower = review.text.toLowerCase();
      const hits = tokens.reduce(
        (count, token) => (lower.includes(token) ? count + 1 : count),
        0
      );
      return { review, hits };
    })
    .filter((entry) => entry.hits > 0)
    .sort((a, b) => b.hits - a.hits);

  if (scored.length === 0) {
    const pos = reviews.filter((r) => r.rating >= 4).length;
    const neg = reviews.filter((r) => r.rating <= 2).length;
    return `Loaded reviews for ${productName} do not explicitly mention "${question.trim()}". Across ${reviews.length} captured reviews, ${pos} are positive and ${neg} raise concerns—you can also ask about materials, inventor history, manufacturing, or specific complaints.`;
  }

  const topMatches = scored.slice(0, 2).map(
    ({ review }) =>
      `• [${review.source} • ${review.sentiment}] "${review.text}"`
  );

  return `Based on ${scored.length} matching dispatch${scored.length > 1 ? 'es' : ''} for ${productName}:\n${topMatches.join('\n')}`;
}
