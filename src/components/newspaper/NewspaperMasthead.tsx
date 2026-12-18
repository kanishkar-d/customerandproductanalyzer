'use client';

import {
  BookOpenCheck,
  Database,
  Printer,
  RotateCcw,
  Search,
  ShieldCheck,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { QUICK_PICK_PRODUCTS } from '@/data/products';

export const NEWSPAPER_SECTIONS = [
  { id: 0, short: 'P.1 Front Page', title: 'Product Type & Lead Story' },
  { id: 1, short: 'P.2 Materials & Craft', title: 'What Material & How It Is Made' },
  { id: 2, short: 'P.3 Inventor & Fame', title: 'Origin, History & Cultural Impact' },
  { id: 3, short: 'P.4 Public Verdict', title: 'Sentiment, Reviews & Q&A' },
  { id: 4, short: 'P.5 Comparison', title: 'Broadsheet Side-by-Side Ledger' },
] as const;

interface NewspaperMastheadProps {
  search: string;
  isSearching: boolean;
  activeProductName: string;
  activePage: number;
  arenaCount: number;
  engineMode?: 'gemini-ai' | 'wikipedia-verified' | 'curated-archive';
  onSearchChange: (value: string) => void;
  onSearchSubmit: (queryOverride?: string) => Promise<void>;
  onSelectPage: (pageIndex: number) => void;
  onResetDefault: () => void;
}

export function NewspaperMasthead({
  search,
  isSearching,
  activeProductName,
  activePage,
  arenaCount,
  engineMode,
  onSearchChange,
  onSearchSubmit,
  onSelectPage,
  onResetDefault,
}: NewspaperMastheadProps) {
  const formattedDate = new Intl.DateTimeFormat('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
    .format(new Date())
    .toUpperCase();

  const engineLabel =
    engineMode === 'gemini-ai'
      ? 'GEMINI 2.5 + ARCHIVE'
      : engineMode === 'wikipedia-verified'
      ? 'LIVE WIKIPEDIA DISPATCH'
      : 'VERIFIED ENCYCLOPEDIA';

  return (
    <header className="newsprint-sheet border-b-2 border-[#171512] px-4 sm:px-8 lg:px-10 pt-5 pb-4 mb-5 relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 newsprint-pulp"
      />

      <div className="relative z-10 space-y-3.5">
        {/* Top Masthead Ears + Nameplate */}
        <div className="grid grid-cols-1 md:grid-cols-12 items-center gap-3 pb-2">
          <div className="hidden md:block md:col-span-3 border border-[#171512] p-2.5 bg-[#efe8d7]">
            <div className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#9b2226]">
              PRESS PROTOCOL
            </div>
            <div className="font-body text-xs text-[#171512] leading-snug mt-0.5">
              Materials, maker history, cultural fame &amp; verified sentiment in one broadsheet.
            </div>
          </div>

          <div className="md:col-span-6 text-center">
            <button
              type="button"
              onClick={onResetDefault}
              className="group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9b2226]"
            >
              <div className="font-mono text-[10px] tracking-[0.26em] uppercase text-[#575046] mb-0.5">
                THE INDEPENDENT PRODUCT &amp; MATERIAL BROADSHEET
              </div>
              <h1 className="font-headline text-3xl sm:text-5xl font-black tracking-[-0.02em] text-[#171512] group-hover:text-[#9b2226] transition-colors">
                THE PRODUCT CHRONICLE
              </h1>
            </button>
          </div>

          <div className="hidden md:flex md:col-span-3 justify-end">
            <div className="border border-[#171512] p-2.5 bg-[#efe8d7] w-full flex flex-col justify-between">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#1d3557]">
                  RELIABILITY DESK
                </span>
                <ShieldCheck className="w-3.5 h-3.5 text-[#1d3557]" />
              </div>
              <div className="font-mono text-[10px] text-[#575046] mt-0.5">
                {engineLabel}
              </div>
            </div>
          </div>
        </div>

        {/* Classic Newspaper Dateline Strip */}
        <div className="double-rule" />
        <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.12em] text-[#3a342c] py-0.5">
          <span>VOL. II • NO. 48 • ARCHIVAL PRINT EDITION</span>
          <span className="font-semibold text-[#171512]">{formattedDate}</span>
          <div className="flex items-center gap-3">
            <span>DOSSIER: {activeProductName}</span>
            <Dialog>
              <DialogTrigger asChild>
                <button
                  type="button"
                  className="underline decoration-[#9b2226] underline-offset-2 text-[#9b2226] font-bold hover:text-[#171512]"
                >
                  ACCURACY CHARTER
                </button>
              </DialogTrigger>
              <DialogContent className="bg-[#f4efe2] border-2 border-[#171512] text-[#171512] rounded-none max-w-md">
                <DialogHeader>
                  <DialogTitle className="font-headline text-xl flex items-center gap-2">
                    <BookOpenCheck className="w-5 h-5 text-[#9b2226]" />
                    100% Reliability &amp; Verification Charter
                  </DialogTitle>
                  <DialogDescription className="text-[#4a443c]">
                    How The Product Chronicle prevents fabricated specifications and guesses.
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-3 text-sm pt-2">
                  <div className="p-3 border border-[#171512]/40 bg-[#efe8d7] space-y-1">
                    <div className="font-mono text-[11px] font-bold uppercase text-[#1d3557]">
                      1. Curated Verified Archive + Live Wikipedia
                    </div>
                    <p className="text-xs text-[#3a342c] leading-relaxed">
                      Featured flagship products carry audited material specs, creator timelines, and milestones. Any other product is fetched live from Wikipedia with a clickable citation link—never invented if missing.
                    </p>
                  </div>
                  <div className="p-3 border border-[#171512]/40 bg-[#efe8d7] space-y-1">
                    <div className="font-mono text-[11px] font-bold uppercase text-[#9b2226] flex items-center gap-1.5">
                      <Database className="w-3.5 h-3.5" />
                      2. Optional Gemini 2.5 Flash Structuring
                    </div>
                    <p className="text-xs text-[#3a342c] leading-relaxed">
                      Adding <code className="px-1 bg-[#e1d8c3] font-mono">GEMINI_API_KEY</code> in{' '}
                      <code className="px-1 bg-[#e1d8c3] font-mono">.env</code> enables live Genkit extraction grounded strictly in fetched Wikipedia dispatches and reviews.
                    </p>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </div>
        <div className="double-rule-bottom" />

        {/* Press Inquiry Search Strip + Featured Classifieds */}
        <div className="pt-1 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="flex flex-1 gap-2">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-[#575046] absolute left-3 top-1/2 -translate-y-1/2" />
              <Input
                value={search}
                onChange={(e) => onSearchChange(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    void onSearchSubmit();
                  }
                }}
                placeholder="Ask about any product, gadget, car, brand, or invention (e.g. Dyson V15, Honda Civic, Rolex)..."
                aria-label="Search any product to print its newspaper dossier"
                className="pl-9 h-10 bg-[#fbf8f0] border-[#171512] text-[#171512] placeholder:text-[#787064] rounded-none focus-visible:ring-1 focus-visible:ring-[#9b2226] text-sm"
              />
            </div>
            <Button
              type="button"
              disabled={isSearching || !search.trim()}
              onClick={() => {
                void onSearchSubmit();
              }}
              className="rounded-none h-10 px-4 sm:px-5 bg-[#171512] hover:bg-[#9b2226] text-[#f4efe2] font-mono text-xs uppercase tracking-wider shrink-0"
            >
              <Printer className="w-3.5 h-3.5 mr-1.5" />
              {isSearching ? 'Setting Type...' : 'Print Edition'}
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={onResetDefault}
              title="Return to Front Edition"
              aria-label="Reset to Front Edition"
              className="rounded-none h-10 px-3 border-[#171512] bg-[#efe8d7] hover:bg-[#e3dac4] text-[#171512] shrink-0"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </Button>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <span className="font-mono text-[10px] uppercase tracking-wider text-[#575046] mr-1">
              Featured:
            </span>
            {QUICK_PICK_PRODUCTS.map((item) => {
              const isActive =
                activeProductName.toLowerCase() === item.toLowerCase();
              return (
                <button
                  key={item}
                  type="button"
                  disabled={isSearching}
                  onClick={() => {
                    onSearchChange(item);
                    void onSearchSubmit(item);
                  }}
                  className={`font-mono text-[10px] px-2 py-1 border transition-colors disabled:opacity-50 ${
                    isActive
                      ? 'bg-[#171512] text-[#f4efe2] border-[#171512]'
                      : 'bg-[#efe8d7] text-[#171512] border-[#9d9381] hover:border-[#171512] hover:bg-[#e5dcc7]'
                  }`}
                >
                  {item}
                </button>
              );
            })}
          </div>
        </div>

        {/* Broadsheet Section Folio Tabs */}
        <nav
          aria-label="Newspaper pages"
          className="pt-2 border-t border-[#171512]/25 grid grid-cols-2 sm:grid-cols-5 gap-1.5"
        >
          {NEWSPAPER_SECTIONS.map((sec) => {
            const isActive = activePage === sec.id;
            return (
              <button
                key={sec.id}
                type="button"
                onClick={() => onSelectPage(sec.id)}
                className={`text-left px-2.5 py-2 border transition-all ${
                  isActive
                    ? 'bg-[#171512] text-[#f4efe2] border-[#171512] shadow-sm'
                    : 'bg-[#efe8d7]/80 text-[#2b2620] border-[#bfb5a2] hover:bg-[#e6decb] hover:border-[#171512]'
                }`}
              >
                <div className="font-mono text-[10px] font-bold uppercase tracking-wider flex items-center justify-between gap-1">
                  <span>{sec.short}</span>
                  {sec.id === 4 && arenaCount > 0 && (
                    <span
                      className={`px-1 text-[9px] ${
                        isActive
                          ? 'bg-[#9b2226] text-[#f4efe2]'
                          : 'bg-[#171512] text-[#f4efe2]'
                      }`}
                    >
                      {arenaCount}
                    </span>
                  )}
                </div>
                <div
                  className={`text-[11px] truncate mt-0.5 ${
                    isActive ? 'text-[#dfd6c3]' : 'text-[#575046]'
                  }`}
                >
                  {sec.title}
                </div>
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
