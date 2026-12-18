'use client';

import { Hammer, Layers } from 'lucide-react';
import type { ProductAnalysis } from '@/types/review';

export function MaterialsWorkshopSheet({
  analysis,
}: {
  analysis: ProductAnalysis;
}) {
  const { productProfile } = analysis;

  return (
    <div className="space-y-8">
      {/* Section Header */}
      <div className="border-b-2 border-[#171512] pb-4 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <div>
          <div className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#9b2226]">
            SECTION B • PAGE 2 • THE WORKSHOP &amp; MATERIALS DESK
          </div>
          <h2 className="font-headline text-3xl sm:text-4xl font-black text-[#171512] mt-1">
            What {analysis.productName} Is Made Of &amp; How It Is Made
          </h2>
        </div>
        <span className="font-mono text-[11px] uppercase text-[#575046]">
          {productProfile.productType}
        </span>
      </div>

      {/* Part 1: Materials & Composition */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.15em] text-[#171512]">
          <Layers className="w-4 h-4 text-[#9b2226]" />
          I. Verified Materials, Alloys &amp; Core Composition
        </div>

        {productProfile.materials.length === 0 ? (
          <div className="border border-[#171512]/40 bg-[#efe8d8] p-5 text-sm text-[#4a443c]">
            No itemized materials were available for this query. Search a verified product or connect Gemini for deeper extraction.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {productProfile.materials.map((mat, idx) => (
              <article
                key={`${mat.name}-${idx}`}
                className="border-2 border-[#171512] bg-[#efe8d8] p-4 space-y-2"
              >
                <div className="flex items-start justify-between gap-2 border-b border-[#171512]/25 pb-2">
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-[#9b2226] font-bold">
                      MATERIAL 0{idx + 1} • {mat.role}
                    </span>
                    <h3 className="font-headline text-xl font-bold text-[#171512]">
                      {mat.name}
                    </h3>
                  </div>
                </div>
                <p className="text-sm text-[#2c2721] leading-relaxed">
                  {mat.detail}
                </p>
              </article>
            ))}
          </div>
        )}
      </section>

      <div className="double-rule" />

      {/* Part 2: How It Is Made */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.15em] text-[#171512]">
          <Hammer className="w-4 h-4 text-[#1d3557]" />
          II. How It Is Made — Step-by-Step Manufacturing Chronicle
        </div>

        {productProfile.howItsMade.length === 0 ? (
          <div className="border border-[#171512]/40 bg-[#efe8d8] p-5 text-sm text-[#4a443c]">
            Manufacturing stages are not available for this entry.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {productProfile.howItsMade.map((stage) => (
              <div
                key={stage.step}
                className="border border-[#171512] bg-[#f8f4ea] p-4 flex flex-col justify-between gap-3"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between border-b border-[#171512]/20 pb-2">
                    <span className="font-headline text-3xl font-black text-[#9b2226]">
                      {stage.step}
                    </span>
                    <span className="font-mono text-[9px] uppercase tracking-widest text-[#575046]">
                      STAGE
                    </span>
                  </div>
                  <h3 className="font-headline text-base font-bold text-[#171512] leading-snug">
                    {stage.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#3a342c] leading-relaxed">
                    {stage.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
