'use client';

import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Download,
  ExternalLink,
  Layers,
  Swords,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { QUICK_PICK_PRODUCTS } from '@/data/products';
import { downloadAnalysisReport } from '@/lib/export';
import { useToast } from '@/hooks/use-toast';
import type { ProductAnalysis } from '@/types/review';

interface FrontPageSheetProps {
  analysis: ProductAnalysis;
  isInArena: boolean;
  onSlideToPage: (pageIndex: number) => void;
  onAddToArena: (analysis: ProductAnalysis) => void;
  onSelectSuggestion: (query: string) => Promise<void>;
}

function SpecimenEngraving({ category }: { category: string }) {
  const label = category.toUpperCase();
  return (
    <div className="border-2 border-[#171512] bg-[#eae2cf] p-4 relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 halftone-dots opacity-40"
      />
      <div className="relative z-10 flex flex-col items-center justify-center py-6 text-center space-y-2.5 border border-[#171512]/40 bg-[#f4efe2]/85 px-4">
        <svg
          viewBox="0 0 180 96"
          className="w-40 h-20 text-[#171512]"
          fill="none"
          aria-hidden="true"
        >
          <rect
            x="16"
            y="12"
            width="148"
            height="72"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeDasharray="4 3"
          />
          <circle cx="90" cy="48" r="24" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="90" cy="48" r="14" stroke="#9b2226" strokeWidth="1.4" />
          <line x1="34" y1="48" x2="146" y2="48" stroke="currentColor" strokeWidth="1" />
          <line x1="90" y1="18" x2="90" y2="78" stroke="currentColor" strokeWidth="1" />
          <path d="M22 20 L34 20 M22 20 L22 32" stroke="currentColor" strokeWidth="1.5" />
          <path d="M158 76 L146 76 M158 76 L158 64" stroke="currentColor" strokeWidth="1.5" />
        </svg>
        <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#575046]">
          SPECIMEN CLASSIFICATION PLATE
        </div>
        <div className="font-headline text-sm font-bold text-[#171512]">
          {label}
        </div>
      </div>
    </div>
  );
}

export function FrontPageSheet({
  analysis,
  isInArena,
  onSlideToPage,
  onAddToArena,
  onSelectSuggestion,
}: FrontPageSheetProps) {
  const { toast } = useToast();
  const { productProfile } = analysis;

  if (!analysis.found) {
    return (
      <div className="space-y-6">
        <div className="border-2 border-[#9b2226] bg-[#9b2226]/10 p-6 space-y-4">
          <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#9b2226]">
            <AlertCircle className="w-4 h-4" />
            PRESS ARCHIVE NOTICE • ZERO-FABRICATION GUARD ACTIVE
          </div>
          <h2 className="font-headline text-3xl sm:text-4xl font-black text-[#171512]">
            No Verified Record Found for &ldquo;{analysis.productName}&rdquo;
          </h2>
          <p className="text-base text-[#3a342c] leading-relaxed max-w-2xl">
            To protect 100% factual accuracy, The Product Chronicle refuses to invent product types, materials, inventors, or customer reviews when a search matches neither our audited encyclopedia nor live Wikipedia records.
          </p>
          <div className="pt-2 flex flex-wrap items-center gap-2">
            <span className="font-mono text-xs uppercase text-[#575046] mr-1">
              Inspect verified editions:
            </span>
            {QUICK_PICK_PRODUCTS.map((item) => (
              <Button
                key={item}
                type="button"
                variant="outline"
                size="sm"
                onClick={() => {
                  void onSelectSuggestion(item);
                }}
                className="rounded-none border-[#171512] bg-[#f4efe2] hover:bg-[#171512] hover:text-[#f4efe2] font-mono text-xs"
              >
                {item}
              </Button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  const handleExport = (format: 'markdown' | 'json') => {
    downloadAnalysisReport(analysis, format);
    toast({
      title: 'Chronicle Edition Saved',
      description: `Downloaded ${analysis.productName} dossier as ${format.toUpperCase()}.`,
    });
  };

  return (
    <div className="space-y-6">
      {/* Urgent Classification Banner: First Tell User What Type of Product It Is */}
      <div className="border-y-2 border-[#171512] bg-[#171512] text-[#f4efe2] px-4 py-2.5 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] bg-[#9b2226] px-2 py-0.5 font-bold">
            PRODUCT TYPE
          </span>
          <span className="font-headline text-sm sm:text-base font-bold tracking-wide">
            {productProfile.productType}
          </span>
        </div>
        <span className="font-mono text-[10px] uppercase tracking-wider text-[#dcd3c0]">
          FETCHED: {analysis.fetchedAtIst}
        </span>
      </div>

      {/* Main Front-Page Headline */}
      <div className="border-b border-[#171512]/30 pb-5 space-y-2">
        <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#9b2226] font-semibold">
          <span>FRONT PAGE LEAD DISPATCH</span>
          <span>•</span>
          <span className="text-[#1d3557] flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5" />
            {productProfile.factReliabilityLabel}
          </span>
        </div>

        <h2 className="font-headline text-4xl sm:text-5xl lg:text-6xl font-black tracking-[-0.025em] leading-[1.03] text-[#171512]">
          {analysis.productName}
        </h2>
        <p className="font-headline italic text-lg sm:text-xl text-[#4a443c]">
          {productProfile.subCategory}
        </p>
      </div>

      {/* Classic 12-Column Broadsheet Front Page */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Main Editorial Story (8 cols) */}
        <div className="lg:col-span-8 space-y-6 lg:pr-6 lg:border-r lg:border-[#171512]/20">
          {productProfile.imageUrl ? (
            <figure className="border-2 border-[#171512] bg-[#eae2cf] p-3">
              <div className="bg-[#f4efe2] border border-[#171512]/40 flex justify-center p-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={productProfile.imageUrl}
                  alt={`${analysis.productName} archival photograph`}
                  className="max-h-60 object-contain grayscale contrast-125 sepia-[0.18]"
                />
              </div>
              <figcaption className="font-mono text-[10px] uppercase tracking-wider text-[#575046] mt-2 flex justify-between gap-2">
                <span>FIG 1. ARCHIVAL PLATE — {analysis.productName.toUpperCase()}</span>
                <span>PUBLIC ENCYCLOPEDIA RECORD</span>
              </figcaption>
            </figure>
          ) : (
            <SpecimenEngraving category={productProfile.productType} />
          )}

          {/* Lead Article with Newspaper Drop-Cap */}
          <div className="space-y-3">
            <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#575046]">
              BY THE TECHNICAL DESK • FULL CLASSIFICATION &amp; BRIEFING
            </div>
            <p className="newspaper-dropcap text-base sm:text-[17px] leading-[1.7] text-[#1f1c18] text-justify">
              {productProfile.summary}
            </p>
          </div>

          {/* Press Specification Ledger */}
          <div className="border-2 border-[#171512] bg-[#efe8d8]">
            <div className="px-4 py-2 bg-[#171512] text-[#f4efe2] font-mono text-[11px] font-bold uppercase tracking-[0.14em]">
              AT-A-GLANCE VERIFIED FACT LEDGER
            </div>
            <dl className="divide-y divide-[#171512]/20 text-sm">
              <div className="grid grid-cols-1 sm:grid-cols-3 px-4 py-2.5 gap-1">
                <dt className="font-mono text-xs uppercase text-[#575046]">
                  Product Type
                </dt>
                <dd className="sm:col-span-2 font-semibold text-[#171512]">
                  {productProfile.productType}
                </dd>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 px-4 py-2.5 gap-1">
                <dt className="font-mono text-xs uppercase text-[#575046]">
                  Creator / Inventor
                </dt>
                <dd className="sm:col-span-2 text-[#171512]">
                  {productProfile.inventorAndHistory.creatorOrFounder}
                </dd>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 px-4 py-2.5 gap-1">
                <dt className="font-mono text-xs uppercase text-[#575046]">
                  Year Introduced
                </dt>
                <dd className="sm:col-span-2 text-[#171512]">
                  {productProfile.inventorAndHistory.yearIntroduced}
                </dd>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 px-4 py-2.5 gap-1">
                <dt className="font-mono text-xs uppercase text-[#575046]">
                  Primary Material
                </dt>
                <dd className="sm:col-span-2 text-[#171512]">
                  {productProfile.materials[0]?.name ?? 'See Page 2 Details'}
                </dd>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 px-4 py-2.5 gap-1">
                <dt className="font-mono text-xs uppercase text-[#575046]">
                  Fame Milestone
                </dt>
                <dd className="sm:col-span-2 font-semibold text-[#9b2226]">
                  {productProfile.fameAndImpact.headlineStat}
                </dd>
              </div>
            </dl>
          </div>
        </div>

        {/* Right Editorial Rail: Inside This Issue + Citations + Actions (4 cols) */}
        <aside className="lg:col-span-4 space-y-5">
          <div className="border-2 border-[#171512] bg-[#eae2cf] p-4 space-y-3">
            <div className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#171512] border-b border-[#171512] pb-1.5 flex items-center gap-2">
              <Layers className="w-3.5 h-3.5 text-[#9b2226]" />
              SLIDE PAGES TO READ FULL DOSSIER
            </div>

            <div className="space-y-2">
              <button
                type="button"
                onClick={() => onSlideToPage(1)}
                className="w-full text-left p-2.5 border border-[#171512]/35 bg-[#f4efe2] hover:bg-[#171512] hover:text-[#f4efe2] transition-colors group"
              >
                <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#9b2226] group-hover:text-[#f4d58d]">
                  PAGE 2 • MATERIALS &amp; MAKING
                </div>
                <div className="text-xs font-semibold mt-0.5 flex items-center justify-between">
                  <span>What material &amp; how it is made</span>
                  <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                </div>
              </button>

              <button
                type="button"
                onClick={() => onSlideToPage(2)}
                className="w-full text-left p-2.5 border border-[#171512]/35 bg-[#f4efe2] hover:bg-[#171512] hover:text-[#f4efe2] transition-colors group"
              >
                <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#9b2226] group-hover:text-[#f4d58d]">
                  PAGE 3 • INVENTOR &amp; FAME
                </div>
                <div className="text-xs font-semibold mt-0.5 flex items-center justify-between">
                  <span>Origin story &amp; global impact</span>
                  <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                </div>
              </button>

              <button
                type="button"
                onClick={() => onSlideToPage(3)}
                className="w-full text-left p-2.5 border border-[#171512]/35 bg-[#f4efe2] hover:bg-[#171512] hover:text-[#f4efe2] transition-colors group"
              >
                <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#9b2226] group-hover:text-[#f4d58d]">
                  PAGE 4 • PUBLIC VERDICT
                </div>
                <div className="text-xs font-semibold mt-0.5 flex items-center justify-between">
                  <span>Reviews, charts &amp; Q&amp;A desk</span>
                  <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                </div>
              </button>
            </div>
          </div>

          {/* Verified Citations */}
          <div className="border border-[#171512] bg-[#efe8d8] p-4 space-y-2.5">
            <div className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#1d3557]">
              VERIFIED SOURCE CITATIONS
            </div>
            {productProfile.sources.length === 0 ? (
              <p className="text-xs text-[#575046]">
                No external links attached for this entry.
              </p>
            ) : (
              <ul className="space-y-1.5">
                {productProfile.sources.map((src) => (
                  <li key={src.url}>
                    <a
                      href={src.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs text-[#1d3557] hover:text-[#9b2226] underline underline-offset-2 font-medium"
                    >
                      <span>{src.label}</span>
                      <ExternalLink className="w-3 h-3 shrink-0" />
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Actions */}
          <div className="space-y-2 pt-1">
            <Button
              type="button"
              onClick={() => onAddToArena(analysis)}
              className="w-full rounded-none bg-[#171512] hover:bg-[#9b2226] text-[#f4efe2] font-mono text-xs uppercase tracking-wider h-10"
            >
              <Swords className="w-3.5 h-3.5 mr-2" />
              {isInArena ? 'Open Comparison Ledger (P.5)' : 'Add to Comparison Ledger'}
            </Button>
            <div className="grid grid-cols-2 gap-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => handleExport('markdown')}
                className="rounded-none border-[#171512] bg-[#efe8d7] hover:bg-[#e5dcc7] text-[#171512] font-mono text-[11px] uppercase h-9"
              >
                <Download className="w-3 h-3 mr-1.5" />
                Save .MD
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => handleExport('json')}
                className="rounded-none border-[#171512] bg-[#efe8d7] hover:bg-[#e5dcc7] text-[#171512] font-mono text-[11px] uppercase h-9"
              >
                <Download className="w-3 h-3 mr-1.5" />
                Save .JSON
              </Button>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
