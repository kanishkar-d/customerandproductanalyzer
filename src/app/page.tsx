'use client';

import { useEffect, useRef, useState } from 'react';
import { NewspaperMasthead } from '@/components/newspaper/NewspaperMasthead';
import { BroadsheetDeck } from '@/components/newspaper/BroadsheetDeck';
import { PRODUCT_SEEDS } from '@/data/products';
import { buildAnalysisFromSeed } from '@/lib/review-engine';
import { analyzeProductAction } from '@/ai/actions';
import { useToast } from '@/hooks/use-toast';
import type { ProductAnalysis } from '@/types/review';

const INITIAL_ANALYSIS: ProductAnalysis = buildAnalysisFromSeed(
  PRODUCT_SEEDS[0]
);
const INITIAL_ARENA: ProductAnalysis[] = [
  INITIAL_ANALYSIS,
  buildAnalysisFromSeed(PRODUCT_SEEDS[2]),
];

export default function Home() {
  const [search, setSearch] = useState(INITIAL_ANALYSIS.productName);
  const [isSearching, setIsSearching] = useState(false);
  const [activeAnalysis, setActiveAnalysis] =
    useState<ProductAnalysis>(INITIAL_ANALYSIS);
  const [arenaItems, setArenaItems] =
    useState<ProductAnalysis[]>(INITIAL_ARENA);

  const [activePage, setActivePage] = useState(0);
  const [slideDirection, setSlideDirection] = useState<'next' | 'prev'>('next');
  const [slideNonce, setSlideNonce] = useState(0);

  const requestSeqRef = useRef(0);
  const mountedRef = useRef(true);
  const { toast } = useToast();

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
    };
  }, []);

  const handleChangePage = (
    targetPage: number,
    explicitDirection?: 'next' | 'prev'
  ) => {
    const bounded = Math.max(0, Math.min(4, targetPage));
    if (bounded === activePage) return;

    const inferredDirection =
      explicitDirection ?? (bounded >= activePage ? 'next' : 'prev');
    setSlideDirection(inferredDirection);
    setActivePage(bounded);
    setSlideNonce((n) => n + 1);
  };

  const runSearch = async (queryOverride?: string) => {
    const targetQuery = (queryOverride ?? search).trim();
    if (!targetQuery || isSearching) return;

    const seq = ++requestSeqRef.current;
    setSearch(targetQuery);
    setIsSearching(true);

    try {
      const result = await analyzeProductAction(targetQuery);
      if (!mountedRef.current || requestSeqRef.current !== seq) return;

      setActiveAnalysis(result);
      setSlideDirection('next');
      setActivePage(0);
      setSlideNonce((n) => n + 1);

      if (!result.found) {
        toast({
          variant: 'destructive',
          title: 'Archive Notice',
          description: `No verified record found for "${targetQuery}".`,
        });
      }
    } catch {
      if (!mountedRef.current || requestSeqRef.current !== seq) return;
      toast({
        variant: 'destructive',
        title: 'Press Lookup Error',
        description:
          'Could not retrieve verified product details right now. Please retry.',
      });
    } finally {
      if (mountedRef.current && requestSeqRef.current === seq) {
        setIsSearching(false);
      }
    }
  };

  const handleAddToArena = (analysis: ProductAnalysis) => {
    const exists = arenaItems.some(
      (item) =>
        item.productName.toLowerCase() === analysis.productName.toLowerCase()
    );

    if (exists) {
      handleChangePage(4, 'next');
      return;
    }

    if (arenaItems.length >= 3) {
      toast({
        variant: 'destructive',
        title: 'Comparison Ledger Full (3/3)',
        description:
          'Remove a product on Page 5 before adding another entry.',
      });
      handleChangePage(4, 'next');
      return;
    }

    setArenaItems((prev) => [...prev, analysis]);
    handleChangePage(4, 'next');
    toast({
      title: 'Added to Broadsheet Ledger',
      description: `${analysis.productName} is now in the Page 5 comparison.`,
    });
  };

  const handleAddArenaQuery = async (query: string) => {
    const clean = query.trim();
    if (!clean || arenaItems.length >= 3 || isSearching) return;

    const duplicate = arenaItems.some(
      (item) => item.productName.toLowerCase() === clean.toLowerCase()
    );
    if (duplicate) {
      toast({
        title: 'Already in Ledger',
        description: `${clean} is already in the comparison.`,
      });
      return;
    }

    setIsSearching(true);
    try {
      const result = await analyzeProductAction(clean);
      if (!mountedRef.current) return;

      if (!result.found) {
        toast({
          variant: 'destructive',
          title: 'Product Not Found',
          description: `Could not verify "${clean}" for comparison.`,
        });
        return;
      }

      setArenaItems((prev) => {
        if (
          prev.some(
            (i) =>
              i.productName.toLowerCase() === result.productName.toLowerCase()
          ) ||
          prev.length >= 3
        ) {
          return prev;
        }
        return [...prev, result];
      });
    } finally {
      if (mountedRef.current) setIsSearching(false);
    }
  };

  const handleRemoveArena = (productName: string) => {
    setArenaItems((prev) =>
      prev.filter(
        (item) => item.productName.toLowerCase() !== productName.toLowerCase()
      )
    );
  };

  const handleResetDefault = () => {
    setSearch(INITIAL_ANALYSIS.productName);
    setActiveAnalysis(INITIAL_ANALYSIS);
    handleChangePage(0, 'prev');
  };

  return (
    <div className="min-h-screen py-4 sm:py-8 px-3 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <NewspaperMasthead
          search={search}
          isSearching={isSearching}
          activeProductName={activeAnalysis.productName}
          activePage={activePage}
          arenaCount={arenaItems.length}
          engineMode={activeAnalysis.engineMode}
          onSearchChange={setSearch}
          onSearchSubmit={runSearch}
          onSelectPage={(page) => handleChangePage(page)}
          onResetDefault={handleResetDefault}
        />

        <main>
          <BroadsheetDeck
            analysis={activeAnalysis}
            activePage={activePage}
            slideDirection={slideDirection}
            slideNonce={slideNonce}
            isLoading={isSearching}
            arenaItems={arenaItems}
            onChangePage={handleChangePage}
            onAddToArena={handleAddToArena}
            onAddArenaQuery={handleAddArenaQuery}
            onRemoveArena={handleRemoveArena}
            onSelectProduct={runSearch}
            onInspectArenaItem={(item) => {
              setSearch(item.productName);
              setActiveAnalysis(item);
              handleChangePage(0, 'prev');
            }}
          />
        </main>
      </div>
    </div>
  );
}
