export type ReviewSource = 'Google' | 'Reddit' | 'Amazon' | 'App Store';

export type SentimentTier =
  | 'Very Positive'
  | 'Positive'
  | 'Neutral'
  | 'Negative'
  | 'Very Negative';

export type EmotionTag =
  | 'Excited'
  | 'Satisfied'
  | 'Mixed'
  | 'Disappointed'
  | 'Frustrated';

export interface ReviewItem {
  id: string;
  source: ReviewSource;
  author: string;
  timestamp: string;
  rating: number;
  text: string;
  sentiment: SentimentTier;
  emotion: EmotionTag;
  verifiedHuman: boolean;
}

export interface DnaMetric {
  metric: string;
  score: number;
}

export interface SentimentBucket {
  name: string;
  value: number;
  color: string;
}

export interface TopicInsight {
  topic: string;
  percentage: number;
}

export interface ViralAlert {
  id: string;
  title: string;
  detail: string;
  severity: 'critical' | 'warning';
  deltaLabel: string;
}

export interface ReviewSummaries {
  positiveSummary: string;
  negativeSummary: string;
  neutralSummary: string;
  overallSummary: string;
}

export interface ConsultantInsights {
  strengths: string[];
  weaknesses: string[];
  recommendations: string[];
}

export interface MaterialSpec {
  name: string;
  role: string;
  detail: string;
}

export interface ManufacturingStep {
  step: string;
  title: string;
  detail: string;
}

export interface InventorHistory {
  creatorOrFounder: string;
  yearIntroduced: string;
  originLocation: string;
  story: string;
}

export interface FameImpact {
  headlineStat: string;
  reachSummary: string;
  milestones: string[];
  culturalImpact: string;
}

export interface FactSource {
  label: string;
  url: string;
}

export interface ProductProfile {
  productType: string;
  subCategory: string;
  summary: string;
  materials: MaterialSpec[];
  howItsMade: ManufacturingStep[];
  inventorAndHistory: InventorHistory;
  fameAndImpact: FameImpact;
  factReliabilityLabel: string;
  sources: FactSource[];
  imageUrl?: string;
}

export type BrandHealth = 'Peak' | 'High' | 'Watch' | 'At Risk';

export interface ProductAnalysis {
  found: boolean;
  productName: string;
  category: string;
  overallGrade: string;
  totalReviewsAnalyzed: number;
  platformsCount: number;
  authenticityScore: number;
  botFilteredCount: number;
  sentimentScore: number;
  brandHealth: BrandHealth;
  excitementShare: number;
  frustrationShare: number;
  dnaMetrics: DnaMetric[];
  sentimentDistribution: SentimentBucket[];
  topics: TopicInsight[];
  viralAlerts: ViralAlert[];
  summaries: ReviewSummaries;
  consultantInsights: ConsultantInsights;
  reviews: ReviewItem[];
  productProfile: ProductProfile;
  engineMode: 'gemini-ai' | 'wikipedia-verified' | 'curated-archive';
  reviewDataStatus: 'curated-sample' | 'unavailable-for-live-lookup';
  fetchedAtIst: string;
  generatedAt: string;
}

export interface AssistantMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  mode?: 'gemini-ai' | 'local-engine';
}
