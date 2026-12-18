'use client';

import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  BarChart2,
  CheckCircle2,
  Info,
  ShieldAlert,
  ShieldCheck,
  TrendingUp,
} from 'lucide-react';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { ReviewDNAChart } from '@/components/dashboard/ReviewDNAChart';
import { SentimentDistribution } from '@/components/dashboard/SentimentDistribution';
import { AIAssistant } from '@/components/dashboard/AIAssistant';
import type {
  ProductAnalysis,
  ReviewSource,
  SentimentTier,
} from '@/types/review';

type SourceFilter = 'all' | ReviewSource;

function inkBadgeStyle(sentiment: SentimentTier): string {
  switch (sentiment) {
    case 'Very Positive':
    case 'Positive':
      return 'border-[#1d3557] text-[#1d3557] bg-[#1d3557]/10';
    case 'Neutral':
      return 'border-[#575046] text-[#575046] bg-[#575046]/10';
    case 'Negative':
    case 'Very Negative':
      return 'border-[#9b2226] text-[#9b2226] bg-[#9b2226]/10';
  }
}

export function PublicVerdictSheet({
  analysis,
}: {
  analysis: ProductAnalysis;
}) {
  const [sourceFilter, setSourceFilter] = useState<SourceFilter>('all');
  const [expanded, setExpanded] = useState(false);

  const filteredReviews = useMemo(() => {
    if (sourceFilter === 'all') return analysis.reviews;
    return analysis.reviews.filter((r) => r.source === sourceFilter);
  }, [analysis.reviews, sourceFilter]);

  const visibleReviews = expanded
    ? filteredReviews
    : filteredReviews.slice(0, 6);

  const hasReviews = analysis.reviews.length > 0;

  return (
    <div className="space-y-8">
      {/* Section Header */}
      <div className="border-b-2 border-[#171512] pb-4 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <div>
          <div className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#9b2226]">
            SECTION D • PAGE 4 • PUBLIC VERDICT &amp; CORRESPONDENT DESK
          </div>
          <h2 className="font-headline text-3xl sm:text-4xl font-black text-[#171512] mt-1">
            Sentiment Pulse, Reader Dispatches &amp; Q&amp;A
          </h2>
        </div>
        <span className="font-mono text-[11px] uppercase text-[#575046]">
          {hasReviews
            ? `GRADE ${analysis.overallGrade} • ${analysis.sentimentScore.toFixed(1)}/5.0`
            : 'ENCYCLOPEDIA VERIFIED EDITION'}
        </span>
      </div>

      {/* Coverage / Provenance Banner */}
      <div className="border border-[#171512] bg-[#efe8d8] px-4 py-3 flex items-start gap-3 text-xs sm:text-sm text-[#2c2721]">
        <Info className="w-4 h-4 text-[#1d3557] shrink-0 mt-0.5" />
        <div>
          {hasReviews ? (
            <span>
              <strong>Coverage Notice:</strong> Displaying{' '}
              <strong>{analysis.reviews.length}</strong> sample curated multi-platform customer signals representing{' '}
              <strong>{analysis.totalReviewsAnalyzed.toLocaleString()}</strong> indexed benchmark ratings across{' '}
              <strong>{analysis.platformsCount}</strong> platforms. Ask the Correspondent Q&amp;A Desk below about materials, history, or reviews.
            </span>
          ) : (
            <span>
              <strong>Live Lookup Reliability Notice:</strong> {analysis.productName} was retrieved live from Wikipedia without external review-scraping APIs configured, so zero fake consumer reviews were fabricated. You can still interrogate verified product facts via the Correspondent Q&amp;A Desk below.
            </span>
          )}
        </div>
      </div>

      {/* Top Row: Charts + Alerts (only when review telemetry exists) */}
      {hasReviews && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* DNA Chart + Authenticity */}
          <div className="lg:col-span-5 border-2 border-[#171512] bg-[#f8f4ea] p-4 space-y-4">
            <div className="flex items-center justify-between border-b border-[#171512]/25 pb-2">
              <div className="font-mono text-xs font-bold uppercase tracking-wider text-[#171512]">
                PRODUCT DNA RADAR
              </div>
              <span className="font-mono text-[10px] text-[#575046]">
                0–100 INDEX
              </span>
            </div>
            <ReviewDNAChart data={analysis.dnaMetrics} />
            <div className="space-y-1.5 pt-2 border-t border-[#171512]/20">
              <div className="flex justify-between font-mono text-xs">
                <span className="text-[#575046]">HUMAN AUTHENTICITY SIGNAL</span>
                <span className="font-bold text-[#1d3557]">
                  {analysis.authenticityScore}%
                </span>
              </div>
              <Progress
                value={analysis.authenticityScore}
                className="h-2 bg-[#dfd5be] rounded-none"
              />
              <div className="font-mono text-[10px] text-[#575046]">
                {analysis.botFilteredCount.toLocaleString()} suspicious/duplicate signals flagged for review
              </div>
            </div>
          </div>

          {/* Sentiment Pulse + Topics */}
          <div className="lg:col-span-4 border-2 border-[#171512] bg-[#f8f4ea] p-4 space-y-4">
            <div className="flex items-center justify-between border-b border-[#171512]/25 pb-2">
              <div className="font-mono text-xs font-bold uppercase tracking-wider text-[#171512] flex items-center gap-1.5">
                <BarChart2 className="w-3.5 h-3.5 text-[#1d3557]" />
                SENTIMENT PULSE
              </div>
              <span className="font-mono text-[10px] text-[#575046]">
                {analysis.excitementShare}% EXCITED
              </span>
            </div>
            <SentimentDistribution data={analysis.sentimentDistribution} />
            <div className="space-y-2.5 pt-2 border-t border-[#171512]/20">
              <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#575046]">
                TOP DISCUSSED TOPICS
              </div>
              {analysis.topics.slice(0, 4).map((t) => (
                <div key={t.topic} className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="font-medium text-[#171512]">{t.topic}</span>
                    <span className="font-mono text-[11px] text-[#575046]">
                      {t.percentage}%
                    </span>
                  </div>
                  <Progress
                    value={t.percentage}
                    className="h-1.5 bg-[#dfd5be] rounded-none"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Viral Warnings */}
          <div className="lg:col-span-3 border-2 border-[#9b2226] bg-[#9b2226]/[0.06] p-4 space-y-3">
            <div className="font-mono text-xs font-bold uppercase tracking-wider text-[#9b2226] border-b border-[#9b2226]/30 pb-2 flex items-center gap-1.5">
              <AlertTriangle className="w-4 h-4" />
              WATCH BULLETINS
            </div>
            {analysis.viralAlerts.map((alert) => (
              <div
                key={alert.id}
                className="border border-[#171512]/30 bg-[#f4efe2] p-3 space-y-1"
              >
                <div className="flex items-center justify-between gap-1">
                  <span className="font-headline text-sm font-bold text-[#171512]">
                    {alert.title}
                  </span>
                  <span className="font-mono text-[9px] font-bold px-1.5 py-0.5 bg-[#9b2226] text-[#f4efe2] inline-flex items-center gap-0.5 shrink-0">
                    <TrendingUp className="w-2.5 h-2.5" />
                    {alert.deltaLabel}
                  </span>
                </div>
                <p className="text-xs text-[#3a342c] leading-relaxed">
                  {alert.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Executive Summary + Correspondent Q&A Desk */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 border-2 border-[#171512] bg-[#efe8d8] p-5 space-y-5">
          <div className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#171512] border-b border-[#171512] pb-2">
            EDITORIAL SUMMARY &amp; CONSULTANT PLAYBOOK
          </div>

          <Tabs defaultValue="overall" className="w-full">
            <TabsList className="grid grid-cols-4 bg-[#e2d8c3] border border-[#171512] rounded-none h-9 p-0.5">
              <TabsTrigger
                value="overall"
                className="rounded-none font-mono text-[11px] data-[state=active]:bg-[#171512] data-[state=active]:text-[#f4efe2]"
              >
                Overall
              </TabsTrigger>
              <TabsTrigger
                value="positive"
                className="rounded-none font-mono text-[11px] data-[state=active]:bg-[#1d3557] data-[state=active]:text-[#f4efe2]"
              >
                Positive
              </TabsTrigger>
              <TabsTrigger
                value="negative"
                className="rounded-none font-mono text-[11px] data-[state=active]:bg-[#9b2226] data-[state=active]:text-[#f4efe2]"
              >
                Negative
              </TabsTrigger>
              <TabsTrigger
                value="neutral"
                className="rounded-none font-mono text-[11px] data-[state=active]:bg-[#575046] data-[state=active]:text-[#f4efe2]"
              >
                Mixed
              </TabsTrigger>
            </TabsList>
            <TabsContent
              value="overall"
              className="mt-3 p-4 bg-[#f8f4ea] border border-[#171512]/30 text-sm text-[#1f1c18] leading-relaxed"
            >
              {analysis.summaries.overallSummary}
            </TabsContent>
            <TabsContent
              value="positive"
              className="mt-3 p-4 bg-[#f8f4ea] border border-[#1d3557]/40 text-sm text-[#1f1c18] leading-relaxed"
            >
              {analysis.summaries.positiveSummary}
            </TabsContent>
            <TabsContent
              value="negative"
              className="mt-3 p-4 bg-[#f8f4ea] border border-[#9b2226]/40 text-sm text-[#1f1c18] leading-relaxed"
            >
              {analysis.summaries.negativeSummary}
            </TabsContent>
            <TabsContent
              value="neutral"
              className="mt-3 p-4 bg-[#f8f4ea] border border-[#171512]/30 text-sm text-[#1f1c18] leading-relaxed"
            >
              {analysis.summaries.neutralSummary}
            </TabsContent>
          </Tabs>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="border border-[#171512]/40 bg-[#f8f4ea] p-3 space-y-1.5">
              <div className="font-mono text-[10px] font-bold uppercase text-[#1d3557] flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3" />
                STRENGTHS
              </div>
              <ul className="space-y-1.5 text-xs text-[#2c2721]">
                {analysis.consultantInsights.strengths.map((s, i) => (
                  <li key={i}>• {s}</li>
                ))}
              </ul>
            </div>
            <div className="border border-[#171512]/40 bg-[#f8f4ea] p-3 space-y-1.5">
              <div className="font-mono text-[10px] font-bold uppercase text-[#9b2226] flex items-center gap-1">
                <AlertTriangle className="w-3 h-3" />
                WEAKNESSES
              </div>
              <ul className="space-y-1.5 text-xs text-[#2c2721]">
                {analysis.consultantInsights.weaknesses.map((w, i) => (
                  <li key={i}>• {w}</li>
                ))}
              </ul>
            </div>
            <div className="border border-[#171512]/40 bg-[#f8f4ea] p-3 space-y-1.5">
              <div className="font-mono text-[10px] font-bold uppercase text-[#171512]">
                RECOMMENDATIONS
              </div>
              <ul className="space-y-1.5 text-xs text-[#2c2721]">
                {analysis.consultantInsights.recommendations.map((r, i) => (
                  <li key={i}>• {r}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5">
          <AIAssistant
            productName={analysis.productName}
            reviews={analysis.reviews}
            profile={analysis.productProfile}
          />
        </div>
      </div>

      {/* Letters to the Editor / Verified Customer Reviews */}
      {hasReviews && (
        <section className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#171512] pb-2">
            <h3 className="font-headline text-2xl font-bold text-[#171512]">
              Letters to the Editor — Cross-Platform Reader Dispatches
            </h3>
            <Tabs
              value={sourceFilter}
              onValueChange={(v) => {
                setSourceFilter(v as SourceFilter);
                setExpanded(false);
              }}
            >
              <TabsList className="bg-[#e2d8c3] border border-[#171512] rounded-none h-8 p-0.5">
                <TabsTrigger
                  value="all"
                  className="rounded-none font-mono text-[10px] data-[state=active]:bg-[#171512] data-[state=active]:text-[#f4efe2]"
                >
                  All ({analysis.reviews.length})
                </TabsTrigger>
                <TabsTrigger
                  value="Google"
                  className="rounded-none font-mono text-[10px] data-[state=active]:bg-[#171512] data-[state=active]:text-[#f4efe2]"
                >
                  Google
                </TabsTrigger>
                <TabsTrigger
                  value="Reddit"
                  className="rounded-none font-mono text-[10px] data-[state=active]:bg-[#171512] data-[state=active]:text-[#f4efe2]"
                >
                  Reddit
                </TabsTrigger>
                <TabsTrigger
                  value="Amazon"
                  className="rounded-none font-mono text-[10px] data-[state=active]:bg-[#171512] data-[state=active]:text-[#f4efe2]"
                >
                  Amazon
                </TabsTrigger>
                <TabsTrigger
                  value="App Store"
                  className="rounded-none font-mono text-[10px] data-[state=active]:bg-[#171512] data-[state=active]:text-[#f4efe2]"
                >
                  App Store
                </TabsTrigger>
              </TabsList>
            </Tabs>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {visibleReviews.map((review) => (
              <article
                key={review.id}
                className="border border-[#171512] bg-[#f8f4ea] p-4 flex flex-col justify-between gap-3"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2 font-mono text-[10px] text-[#575046]">
                    <span className="font-bold uppercase text-[#171512]">
                      {review.source} • {review.author}
                    </span>
                    <span>{review.timestamp}</span>
                  </div>
                  <p className="text-sm text-[#1f1c18] leading-relaxed italic">
                    &ldquo;{review.text}&rdquo;
                  </p>
                </div>

                <div className="pt-2 border-t border-[#171512]/20 flex items-center justify-between gap-2">
                  <span
                    className={`font-mono text-[10px] font-bold uppercase px-1.5 py-0.5 border ${inkBadgeStyle(
                      review.sentiment
                    )}`}
                  >
                    {review.sentiment} ({review.rating}/5)
                  </span>
                  <span
                    className={`font-mono text-[10px] inline-flex items-center gap-1 ${
                      review.verifiedHuman ? 'text-[#1d3557]' : 'text-[#9b2226]'
                    }`}
                  >
                    {review.verifiedHuman ? (
                      <>
                        <ShieldCheck className="w-3 h-3" />
                        {review.emotion}
                      </>
                    ) : (
                      <>
                        <ShieldAlert className="w-3 h-3" />
                        Warning Signal
                      </>
                    )}
                  </span>
                </div>
              </article>
            ))}
          </div>

          {filteredReviews.length > 6 && (
            <div className="flex justify-center pt-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => setExpanded((prev) => !prev)}
                className="rounded-none border-[#171512] bg-[#efe8d8] hover:bg-[#171512] hover:text-[#f4efe2] font-mono text-xs uppercase"
              >
                {expanded
                  ? 'Show Fewer Dispatches'
                  : `Read All ${filteredReviews.length} Sample Dispatches`}
              </Button>
            </div>
          )}
        </section>
      )}
    </div>
  );
}
