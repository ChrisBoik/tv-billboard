"use client";

import { useCallback } from "react"

import { TrendingUp, TrendingDown, BarChart3, Globe } from "lucide-react";
import type { StockData, PinnedItem } from "@/lib/billboard-types";
import { useAutoScroll } from "@/hooks/use-auto-scroll";
import { PinnedBadges } from "../pinned-badges";

interface StocksSlideProps {
  stocks: StockData[];
  slideKey?: string | number;
  pinnedItems?: PinnedItem[];
}

function StockCard({ stock }: { stock: StockData }) {
  const isPositive = stock.change >= 0;

  return (
    <div 
      className="bg-card/60 backdrop-blur-sm rounded-xl p-5 border border-border/30"
    >
      <div className="flex items-start justify-between mb-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-2xl font-bold text-foreground">{stock.symbol}</span>
            <span className="text-sm px-2 py-0.5 rounded bg-secondary text-muted-foreground">
              {stock.currency}
            </span>
          </div>
          <p className="text-sm text-muted-foreground mt-0.5 truncate max-w-[120px]">
            {stock.name}
          </p>
        </div>
        {isPositive ? (
          <TrendingUp className="w-6 h-6 text-[var(--positive)] shrink-0" />
        ) : (
          <TrendingDown className="w-6 h-6 text-[var(--negative)] shrink-0" />
        )}
      </div>

      <div className="flex items-end justify-between">
        <span className="text-3xl font-semibold text-foreground tabular-nums">
          {stock.price.toLocaleString(undefined, {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          })}
        </span>
        <div className="text-right">
          <span
            className={`text-xl font-medium tabular-nums ${
              isPositive ? "text-[var(--positive)]" : "text-[var(--negative)]"
            }`}
          >
            {isPositive ? "+" : ""}
            {stock.change.toFixed(2)}
          </span>
          <span
            className={`block text-lg tabular-nums ${
              isPositive ? "text-[var(--positive)]" : "text-[var(--negative)]"
            }`}
          >
            ({isPositive ? "+" : ""}
            {stock.changePercent.toFixed(2)}%)
          </span>
        </div>
      </div>
    </div>
  );
}

export function StocksSlide({ stocks, slideKey, pinnedItems = [] }: StocksSlideProps) {
  const localStocks = stocks.filter((s) => s.market === "local");
  const foreignStocks = stocks.filter((s) => s.market === "foreign");

  // Only show stock-related pinned items
  const pinnedStocks = pinnedItems.filter(item => item.type === "stock");

  // Auto-scroll for local stocks if more than 3
  const { containerRef: localRef } = useAutoScroll({
    enabled: localStocks.length > 3,
    speed: 25,
    initialDelay: 3000,
    alternateDirection: true,
    resetKey: `${slideKey}-local`,
    slideId: "stocks-local",
  });

  // Auto-scroll for foreign stocks if more than 3 - synchronized start
  const { containerRef: foreignRef } = useAutoScroll({
    enabled: foreignStocks.length > 3,
    speed: 25,
    initialDelay: 3000,
    alternateDirection: true,
    resetKey: `${slideKey}-foreign`,
    slideId: "stocks-foreign",
  });

  const createLocalRef = useCallback((index: number) => (el: HTMLDivElement | null) => {
    // Implementation for createLocalRef
  }, []);

  const createForeignRef = useCallback((index: number) => (el: HTMLDivElement | null) => {
    // Implementation for createForeignRef
  }, []);

  return (
    <div className="h-full flex flex-col p-12">
      {/* Header */}
      <div className="flex items-center gap-4 mb-6">
        <div className="w-16 h-16 rounded-2xl bg-primary/20 flex items-center justify-center">
          <BarChart3 className="w-8 h-8 text-primary" />
        </div>
        <div className="flex-1">
          <h2 className="text-5xl font-bold text-foreground">Market Watch</h2>
          <p className="text-2xl text-muted-foreground mt-1">
            Live stock prices and trends
          </p>
        </div>
      </div>
      
      {/* Pinned badges underneath header */}
      {pinnedStocks.length > 0 && (
        <div className="flex justify-center mb-6">
          <PinnedBadges items={pinnedStocks} />
        </div>
      )}

      {/* Content - Independent column containers */}
      <div className="flex-1 grid grid-cols-2 gap-8 overflow-hidden">
        {/* Local Stocks Column */}
        <div className="flex flex-col min-h-0">
          <div className="flex items-center gap-2 mb-4">
            <BarChart3 className="w-5 h-5 text-muted-foreground" />
            <h3 className="text-xl font-semibold text-muted-foreground">
              Local Market
            </h3>
            <span className="text-sm text-muted-foreground/60 ml-auto">
              {localStocks.length} stocks
            </span>
          </div>
          <div 
            ref={localRef}
            className="flex-1 overflow-y-auto scrollbar-hide"
          >
            <div className="grid gap-4">
              {localStocks.map((stock) => (
                <StockCard 
                  key={stock.symbol} 
                  stock={stock}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Foreign Stocks Column */}
        <div className="flex flex-col min-h-0">
          <div className="flex items-center gap-2 mb-4">
            <Globe className="w-5 h-5 text-muted-foreground" />
            <h3 className="text-xl font-semibold text-muted-foreground">
              International
            </h3>
            <span className="text-sm text-muted-foreground/60 ml-auto">
              {foreignStocks.length} stocks
            </span>
          </div>
          <div 
            ref={foreignRef}
            className="flex-1 overflow-y-auto scrollbar-hide"
          >
            <div className="grid gap-4">
              {foreignStocks.map((stock) => (
                <StockCard 
                  key={stock.symbol} 
                  stock={stock}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="mt-6 text-center text-muted-foreground text-lg">
        Data refreshes every 15 minutes
      </div>
    </div>
  );
}
