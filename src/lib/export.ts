import type { ProductAnalysis } from '@/types/review';

export function formatAnalysisMarkdown(analysis: ProductAnalysis): string {
  const { productProfile } = analysis;
  const lines = [
    `# The Product Chronicle — ${analysis.productName}`,
    '',
    `- **Product Type:** ${productProfile.productType}`,
    `- **Classification:** ${productProfile.subCategory}`,
    `- **Fetched:** ${analysis.fetchedAtIst}`,
    `- **Verification:** ${productProfile.factReliabilityLabel}`,
    '',
    '## Overview',
    productProfile.summary,
    '',
    '## Materials & Composition',
    ...(productProfile.materials.length > 0
      ? productProfile.materials.map(
          (m) => `- **${m.name}** (${m.role}): ${m.detail}`
        )
      : ['- Not itemized in retrieved record.']),
    '',
    '## How It Is Made',
    ...(productProfile.howItsMade.length > 0
      ? productProfile.howItsMade.map(
          (s) => `${s.step}. **${s.title}:** ${s.detail}`
        )
      : ['1. Not itemized in retrieved record.']),
    '',
    '## Origin & Inventor',
    `- **Creator / Founder:** ${productProfile.inventorAndHistory.creatorOrFounder}`,
    `- **Introduced:** ${productProfile.inventorAndHistory.yearIntroduced}`,
    `- **Origin:** ${productProfile.inventorAndHistory.originLocation}`,
    `- **History:** ${productProfile.inventorAndHistory.story}`,
    '',
    '## Fame & Cultural Impact',
    `- **Headline Milestone:** ${productProfile.fameAndImpact.headlineStat}`,
    `- **Reach:** ${productProfile.fameAndImpact.reachSummary}`,
    ...productProfile.fameAndImpact.milestones.map((m) => `  - ${m}`),
    '',
    '## Customer Sentiment & Verdict',
    `- **Overall Grade:** ${analysis.overallGrade}`,
    `- **Sentiment Score:** ${analysis.sentimentScore > 0 ? `${analysis.sentimentScore.toFixed(1)} / 5.0` : 'Unavailable'}`,
    `- **Authenticity Score:** ${analysis.totalReviewsAnalyzed > 0 ? `${analysis.authenticityScore}%` : 'Unavailable'}`,
    `- **Overall Summary:** ${analysis.summaries.overallSummary}`,
    '',
    '## Verified Sources',
    ...(productProfile.sources.length > 0
      ? productProfile.sources.map((s) => `- [${s.label}](${s.url})`)
      : ['- None attached']),
    '',
  ];

  return lines.join('\n');
}

export function downloadAnalysisReport(
  analysis: ProductAnalysis,
  format: 'markdown' | 'json' = 'markdown'
): void {
  const safeSlug =
    analysis.productName
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '') || 'dossier';

  const content =
    format === 'json'
      ? JSON.stringify(analysis, null, 2)
      : formatAnalysisMarkdown(analysis);

  const mimeType =
    format === 'json'
      ? 'application/json;charset=utf-8'
      : 'text/markdown;charset=utf-8';
  const ext = format === 'json' ? 'json' : 'md';

  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = `chronicle-${safeSlug}.${ext}`;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(url);
}
