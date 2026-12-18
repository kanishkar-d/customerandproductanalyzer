'use client';

import { Award, Compass, History, MapPin } from 'lucide-react';
import type { ProductAnalysis } from '@/types/review';

export function HistoryFameSheet({
  analysis,
}: {
  analysis: ProductAnalysis;
}) {
  const { inventorAndHistory, fameAndImpact } = analysis.productProfile;

  return (
    <div className="space-y-8">
      {/* Section Header */}
      <div className="border-b-2 border-[#171512] pb-4 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <div>
          <div className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#9b2226]">
            SECTION C • PAGE 3 • ORIGIN, INVENTOR &amp; FAME ARCHIVE
          </div>
          <h2 className="font-headline text-3xl sm:text-4xl font-black text-[#171512] mt-1">
            Who Created {analysis.productName} &amp; Why It Became Famous
          </h2>
        </div>
        <span className="font-mono text-[11px] uppercase text-[#575046]">
          INTRODUCED: {inventorAndHistory.yearIntroduced}
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Inventor & Genesis */}
        <section className="lg:col-span-6 space-y-5 lg:pr-6 lg:border-r lg:border-[#171512]/25">
          <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.15em] text-[#171512]">
            <History className="w-4 h-4 text-[#9b2226]" />
            I. The Inventor, Creator &amp; Origin Story
          </div>

          <div className="border-2 border-[#171512] bg-[#efe8d8] p-4 space-y-3">
            <div className="space-y-1">
              <div className="font-mono text-[10px] uppercase tracking-wider text-[#575046]">
                CREATOR / FOUNDING MINDS
              </div>
              <div className="font-headline text-xl font-bold text-[#171512]">
                {inventorAndHistory.creatorOrFounder}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-[#171512]/20 text-xs">
              <div className="flex items-start gap-2">
                <Compass className="w-4 h-4 text-[#9b2226] shrink-0 mt-0.5" />
                <div>
                  <div className="font-mono text-[10px] uppercase text-[#575046]">
                    DEBUT TIMELINE
                  </div>
                  <div className="font-semibold text-[#171512]">
                    {inventorAndHistory.yearIntroduced}
                  </div>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#1d3557] shrink-0 mt-0.5" />
                <div>
                  <div className="font-mono text-[10px] uppercase text-[#575046]">
                    ORIGIN LOCATION
                  </div>
                  <div className="font-semibold text-[#171512]">
                    {inventorAndHistory.originLocation}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <p className="newspaper-dropcap text-base leading-[1.75] text-[#1f1c18] text-justify">
            {inventorAndHistory.story}
          </p>
        </section>

        {/* Right Column: Fame & Cultural Milestones */}
        <section className="lg:col-span-6 space-y-5">
          <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.15em] text-[#171512]">
            <Award className="w-4 h-4 text-[#1d3557]" />
            II. How Famous It Is &amp; Historic Milestones
          </div>

          {/* Broadsheet Pull-Quote Stat Box */}
          <blockquote className="border-y-2 border-[#171512] bg-[#171512] text-[#f4efe2] p-5 text-center space-y-2">
            <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#f4d58d]">
              HEADLINE ACHIEVEMENT
            </div>
            <div className="font-headline text-2xl sm:text-3xl font-black leading-tight">
              &ldquo;{fameAndImpact.headlineStat}&rdquo;
            </div>
          </blockquote>

          <div className="space-y-3">
            <h3 className="font-headline text-lg font-bold text-[#171512]">
              Global Reach &amp; Market Standing
            </h3>
            <p className="text-sm sm:text-base leading-relaxed text-[#2c2721]">
              {fameAndImpact.reachSummary}
            </p>
          </div>

          {fameAndImpact.milestones.length > 0 && (
            <div className="border border-[#171512] bg-[#efe8d8] p-4 space-y-2.5">
              <div className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#9b2226]">
                KEY RECOGNITION &amp; MILESTONES
              </div>
              <ul className="space-y-2 text-xs sm:text-sm text-[#1f1c18]">
                {fameAndImpact.milestones.map((m, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="font-mono text-xs font-bold text-[#9b2226]">
                      [{idx + 1}]
                    </span>
                    <span className="leading-relaxed">{m}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="border-l-4 border-[#1d3557] pl-4 py-1">
            <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#1d3557]">
              CULTURAL IMPACT
            </div>
            <p className="text-sm italic text-[#2c2721] mt-1 leading-relaxed">
              {fameAndImpact.culturalImpact}
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
