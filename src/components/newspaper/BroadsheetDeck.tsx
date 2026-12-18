'use client';

import { useEffect, useRef, type TouchEvent } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { NEWSPAPER_SECTIONS } from '@/components/newspaper/NewspaperMasthead';
import { FrontPageSheet } from '@/components/newspaper/FrontPageSheet';
import { MaterialsWorkshopSheet } from '@/components/newspaper/MaterialsWorkshopSheet';
import { HistoryFameSheet } from '@/components/newspaper/HistoryFameSheet';
import { PublicVerdictSheet } from '@/components/newspaper/PublicVerdictSheet';
import { ComparisonLedgerSheet } from '@/components/newspaper/ComparisonLedgerSheet';
import type { ProductAnalysis } from '@/types/review';

interface BroadsheetDeckProps {
  analysis: ProductAnalysis;
  activePage: number;
  slideDirection: 'next' | 'prev';
  slideNonce: number;
  isLoading: boolean;
  arenaItems: ProductAnalysis[];
  onChangePage: (targetPage: number, direction?: 'next' | 'prev') => void;
  onAddToArena: (analysis: ProductAnalysis) => void;
  onAddArenaQuery: (query: string) => Promise<void>;
  onRemoveArena: (productName: string) => void;
  onSelectProduct: (query: string) => Promise<void>;
  onInspectArenaItem: (analysis: ProductAnalysis) => void;
}

export function BroadsheetDeck({
  analysis,
  activePage,
  slideDirection,
  slideNonce,
  isLoading,
  arenaItems,
  onChangePage,
  onAddToArena,
  onAddArenaQuery,
  onRemoveArena,
  onSelectProduct,
  onInspectArenaItem,
}: BroadsheetDeckProps) {
  const touchStartXRef = useRef<number | null>(null);
  const touchStartYRef = useRef<number | null>(null);

  const totalPages = NEWSPAPER_SECTIONS.length;

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable)
      ) {
        return;
      }

      if (e.key === 'ArrowRight' && activePage < totalPages - 1) {
        onChangePage(activePage + 1, 'next');
      } else if (e.key === 'ArrowLeft' && activePage > 0) {
        onChangePage(activePage - 1, 'prev');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activePage, totalPages, onChangePage]);

  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    const touch = e.touches[0];
    if (!touch) return;
    touchStartXRef.current = touch.clientX;
    touchStartYRef.current = touch.clientY;
  };

  const handleTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    if (touchStartXRef.current === null || touchStartYRef.current === null) {
      return;
    }
    const touch = e.changedTouches[0];
    if (!touch) return;

    const dx = touch.clientX - touchStartXRef.current;
    const dy = touch.clientY - touchStartYRef.current;
    touchStartXRef.current = null;
    touchStartYRef.current = null;

    // Only trigger swipe if clear horizontal gesture
    if (Math.abs(dx) > 65 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      if (dx < 0 && activePage < totalPages - 1) {
        onChangePage(activePage + 1, 'next');
      } else if (dx > 0 && activePage > 0) {
        onChangePage(activePage - 1, 'prev');
      }
    }
  };

  const isInArena = arenaItems.some(
    (item) =>
      item.productName.toLowerCase() === analysis.productName.toLowerCase()
  );

  const prevLabel =
    activePage > 0 ? NEWSPAPER_SECTIONS[activePage - 1]?.short : null;
  const nextLabel =
    activePage < totalPages - 1
      ? NEWSPAPER_SECTIONS[activePage + 1]?.short
      : null;

  return (
    <div
      className="relative pb-8"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Underlying Stacked Newspaper Sheets for Physical Broadsheet Depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bottom-8 paper-stack-under-2"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bottom-8 paper-stack-under-1"
      />

      {/* Active Sliding Broadsheet Page */}
      <div
        key={`${analysis.productName}-${activePage}-${slideNonce}`}
        className={`newsprint-sheet relative z-10 px-4 sm:px-8 lg:px-10 py-6 sm:py-8 overflow-hidden ${
          slideDirection === 'next' ? 'paper-slide-next' : 'paper-slide-prev'
        }`}
      >
        {/* Subtle Paper Grain + Spine Fold Shadow Glint */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 newsprint-pulp"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-40 bg-gradient-to-l from-black/[0.08] to-transparent paper-fold-sweep"
        />

        {/* Top Page-Slide Bar */}
        <div className="relative z-10 flex items-center justify-between gap-3 pb-5 mb-6 border-b border-[#171512]/25 font-mono text-[11px] uppercase tracking-wider">
          <button
            type="button"
            disabled={activePage === 0}
            onClick={() => onChangePage(activePage - 1, 'prev')}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 border border-[#171512] bg-[#efe8d8] hover:bg-[#171512] hover:text-[#f4efe2] disabled:opacity-35 disabled:pointer-events-none transition-colors"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">
              {prevLabel ? `Slide Back: ${prevLabel}` : 'Front Cover'}
            </span>
            <span className="sm:hidden">Prev</span>
          </button>

          <div className="text-center text-[#4a443c]">
            SHEET {activePage + 1} OF {totalPages} •{' '}
            <span className="font-bold text-[#171512]">
              {NEWSPAPER_SECTIONS[activePage]?.title}
            </span>
          </div>

          <button
            type="button"
            disabled={activePage === totalPages - 1}
            onClick={() => onChangePage(activePage + 1, 'next')}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 border border-[#171512] bg-[#171512] text-[#f4efe2] hover:bg-[#9b2226] disabled:opacity-35 disabled:pointer-events-none transition-colors"
          >
            <span className="hidden sm:inline">
              {nextLabel ? `Slide Paper: ${nextLabel}` : 'Final Sheet'}
            </span>
            <span className="sm:hidden">Next</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Active Sheet Content */}
        <div className="relative z-10 min-h-[520px]">
          {activePage === 0 && (
            <FrontPageSheet
              analysis={analysis}
              isInArena={isInArena}
              onSlideToPage={(page) => onChangePage(page, 'next')}
              onAddToArena={onAddToArena}
              onSelectSuggestion={onSelectProduct}
            />
          )}
          {activePage === 1 && <MaterialsWorkshopSheet analysis={analysis} />}
          {activePage === 2 && <HistoryFameSheet analysis={analysis} />}
          {activePage === 3 && <PublicVerdictSheet analysis={analysis} />}
          {activePage === 4 && (
            <ComparisonLedgerSheet
              items={arenaItems}
              isLoading={isLoading}
              onAddProduct={onAddArenaQuery}
              onRemoveProduct={onRemoveArena}
              onInspectProduct={onInspectArenaItem}
            />
          )}
        </div>

        {/* Bottom Newspaper Page-Corner Turn Footer */}
        <div className="relative z-10 mt-10 pt-5 border-t-2 border-[#171512] flex flex-wrap items-center justify-between gap-3 font-mono text-[11px] uppercase tracking-wider">
          <button
            type="button"
            disabled={activePage === 0}
            onClick={() => onChangePage(activePage - 1, 'prev')}
            className="inline-flex items-center gap-1.5 px-3 py-2 border border-[#171512] bg-[#efe8d8] hover:bg-[#171512] hover:text-[#f4efe2] disabled:opacity-35 disabled:pointer-events-none transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
            {prevLabel ? `Turn to ${prevLabel}` : 'Start of Edition'}
          </button>

          <span className="hidden md:inline text-[#575046]">
            TIP: USE ← / → ARROW KEYS OR SWIPE TO SLIDE SHEETS
          </span>

          <button
            type="button"
            disabled={activePage === totalPages - 1}
            onClick={() => onChangePage(activePage + 1, 'next')}
            className="inline-flex items-center gap-1.5 px-3 py-2 border border-[#171512] bg-[#171512] text-[#f4efe2] hover:bg-[#9b2226] disabled:opacity-35 disabled:pointer-events-none transition-colors"
          >
            {nextLabel ? `Slide to ${nextLabel}` : 'End of Edition'}
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
