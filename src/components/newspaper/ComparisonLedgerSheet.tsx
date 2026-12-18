'use client';

import { useState } from 'react';
import { Plus, Swords, Trophy, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Progress } from '@/components/ui/progress';
import { QUICK_PICK_PRODUCTS } from '@/data/products';
import type { ProductAnalysis } from '@/types/review';

interface ComparisonLedgerSheetProps {
  items: ProductAnalysis[];
  isLoading: boolean;
  onAddProduct: (query: string) => Promise<void>;
  onRemoveProduct: (productName: string) => void;
  onInspectProduct: (analysis: ProductAnalysis) => void;
}

export function ComparisonLedgerSheet({
  items,
  isLoading,
  onAddProduct,
  onRemoveProduct,
  onInspectProduct,
}: ComparisonLedgerSheetProps) {
  const [newQuery, setNewQuery] = useState('');

  const handleAdd = async (override?: string) => {
    const target = (override ?? newQuery).trim();
    if (!target || isLoading) return;
    if (!override) setNewQuery('');
    await onAddProduct(target);
  };

  const topSentiment = items.reduce(
    (best, item) => Math.max(best, item.sentimentScore),
    0
  );

  return (
    <div className="space-y-6">
      <div className="border-b-2 border-[#171512] pb-4 flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <div className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#9b2226]">
            SECTION E • PAGE 5 • COMPARATIVE BROADSHEET LEDGER
          </div>
          <h2 className="font-headline text-3xl sm:text-4xl font-black text-[#171512] mt-1">
            Side-by-Side Product, Material &amp; Verdict Comparison
          </h2>
        </div>

        <div className="flex gap-2 w-full lg:w-auto">
          <Input
            value={newQuery}
            onChange={(e) => setNewQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') void handleAdd();
            }}
            placeholder="Add product to ledger..."
            disabled={items.length >= 3 || isLoading}
            className="rounded-none bg-[#fbf8f0] border-[#171512] text-[#171512] lg:w-60 h-9 text-sm"
          />
          <Button
            type="button"
            disabled={items.length >= 3 || isLoading || !newQuery.trim()}
            onClick={() => {
              void handleAdd();
            }}
            className="rounded-none h-9 bg-[#171512] hover:bg-[#9b2226] text-[#f4efe2] font-mono text-xs uppercase shrink-0"
          >
            <Plus className="w-3.5 h-3.5 mr-1" />
            Add ({items.length}/3)
          </Button>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-1.5">
        <span className="font-mono text-[10px] uppercase text-[#575046] mr-1">
          Quick Add to Ledger:
        </span>
        {QUICK_PICK_PRODUCTS.map((preset) => {
          const exists = items.some(
            (i) => i.productName.toLowerCase() === preset.toLowerCase()
          );
          return (
            <button
              key={preset}
              type="button"
              disabled={exists || items.length >= 3 || isLoading}
              onClick={() => {
                void handleAdd(preset);
              }}
              className="font-mono text-[10px] px-2.5 py-1 border border-[#171512]/40 bg-[#efe8d8] hover:bg-[#171512] hover:text-[#f4efe2] disabled:opacity-40 transition-colors"
            >
              {exists ? `✓ ${preset}` : `+ ${preset}`}
            </button>
          );
        })}
      </div>

      {items.length === 0 ? (
        <div className="border-2 border-dashed border-[#171512]/50 bg-[#efe8d8] p-10 text-center space-y-2">
          <Swords className="w-8 h-8 text-[#9b2226] mx-auto" />
          <div className="font-headline text-xl font-bold text-[#171512]">
            Comparison Ledger Is Empty
          </div>
          <p className="text-sm text-[#4a443c] max-w-md mx-auto">
            Add up to three products above to compare their classification, materials, origin, fame, and customer sentiment side-by-side.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {items.map((item) => {
            const isLeader =
              items.length > 1 &&
              topSentiment > 0 &&
              item.sentimentScore === topSentiment;

            return (
              <article
                key={item.productName}
                className={`border-2 p-5 bg-[#f8f4ea] flex flex-col justify-between gap-4 ${
                  isLeader ? 'border-[#9b2226]' : 'border-[#171512]'
                }`}
              >
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-2 border-b border-[#171512]/25 pb-3">
                    <div>
                      {isLeader && (
                        <div className="inline-flex items-center gap-1 font-mono text-[10px] font-bold uppercase bg-[#9b2226] text-[#f4efe2] px-2 py-0.5 mb-1.5">
                          <Trophy className="w-3 h-3" />
                          SENTIMENT LEADER
                        </div>
                      )}
                      <h3 className="font-headline text-2xl font-black text-[#171512]">
                        {item.productName}
                      </h3>
                      <div className="font-mono text-[10px] uppercase text-[#575046] mt-0.5">
                        {item.productProfile.productType}
                      </div>
                    </div>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      onClick={() => onRemoveProduct(item.productName)}
                      aria-label={`Remove ${item.productName}`}
                      className="h-7 w-7 rounded-none text-[#575046] hover:text-[#9b2226]"
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  </div>

                  <dl className="space-y-2.5 text-xs">
                    <div>
                      <dt className="font-mono text-[10px] uppercase text-[#575046]">
                        PRIMARY MATERIAL
                      </dt>
                      <dd className="font-semibold text-[#171512]">
                        {item.productProfile.materials[0]?.name ?? 'See dossier'}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[10px] uppercase text-[#575046]">
                        CREATOR &amp; YEAR
                      </dt>
                      <dd className="text-[#171512]">
                        {item.productProfile.inventorAndHistory.creatorOrFounder} (
                        {item.productProfile.inventorAndHistory.yearIntroduced})
                      </dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[10px] uppercase text-[#575046]">
                        FAME MILESTONE
                      </dt>
                      <dd className="font-semibold text-[#9b2226]">
                        {item.productProfile.fameAndImpact.headlineStat}
                      </dd>
                    </div>
                  </dl>

                  {item.reviews.length > 0 && (
                    <div className="space-y-2 pt-2 border-t border-[#171512]/20">
                      <div className="flex justify-between font-mono text-xs">
                        <span>SENTIMENT</span>
                        <span className="font-bold">
                          {item.sentimentScore.toFixed(1)} / 5.0
                        </span>
                      </div>
                      {item.dnaMetrics.slice(0, 3).map((m) => (
                        <div key={m.metric} className="space-y-1">
                          <div className="flex justify-between font-mono text-[10px] text-[#575046]">
                            <span>{m.metric}</span>
                            <span>{m.score}</span>
                          </div>
                          <Progress
                            value={m.score}
                            className="h-1.5 bg-[#dfd5be] rounded-none"
                          />
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <Button
                  type="button"
                  variant="outline"
                  onClick={() => onInspectProduct(item)}
                  className="w-full rounded-none border-[#171512] bg-[#efe8d8] hover:bg-[#171512] hover:text-[#f4efe2] font-mono text-xs uppercase"
                >
                  Open Full Broadsheet (P.1)
                </Button>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
