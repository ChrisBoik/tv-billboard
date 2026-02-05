"use client";

import { TrendingUp, TrendingDown, BarChart3, Globe } from "lucide-react";
import type { StockData, PinnedItem } from "@/lib/billboard-types";
import { ContentCarousel } from "../content-carousel";
import { PinnedBadges } from "../pinned-badges";

interface StocksSlideProps {
  stocks: StockData[];
  slideKey?: string | number;
  pinnedItems?: PinnedItem[];
}

function StockCard({ stock }: { stock: StockData }) {
  const isPositive = stock.change >= 0;

  return (
    <div className="bg-card/60 backdrop-blur-sm rounded-lg p-3 border border-border/30">
      <div className="flex items-start justify-between mb-1.5">
        <div>
          <div className="flex items-center gap-1.5">
            <span className="text-base font-bold text-foreground">
              {stock.symbol}
            </span>
            <span className="text-[10px] px-1.5 py-0.5 rounded bg-secondary text-muted-foreground">
              {stock.currency}
            </span>
          </div>
          <p className="text-xs text-muted-foreground mt-0.5 truncate max-w-25">
            {stock.name}
          </p>
        </div>
        {isPositive ? (
          <TrendingUp className="w-4 h-4 text-[var(--positive)] shrink-0" />
        ) : (
          <TrendingDown className="w-4 h-4 text-[var(--negative)] shrink-0" />
        )}
      </div>

      <div className="flex items-end justify-between">
        <span className="text-xl font-semibold text-foreground tabular-nums">
          {stock.price.toLocaleString(undefined, {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          })}
        </span>
        <div className="text-right">
          <span
            className={`text-sm font-medium tabular-nums ${
              isPositive ? "text-[var(--positive)]" : "text-[var(--negative)]"
            }`}
          >
            {isPositive ? "+" : ""}
            {stock.change.toFixed(2)}
          </span>
          <span
            className={`block text-xs tabular-nums ${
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

const STOCKS_PER_PAGE = 8; // 4 per column x 2 columns

export function StocksSlide({
  stocks,
  slideKey: _slideKey,
  pinnedItems = [],
}: StocksSlideProps) {
  const localStocks = stocks.filter((s) => s.market === "local");
  const foreignStocks = stocks.filter((s) => s.market === "foreign");

  // Only show stock-related pinned items
  const pinnedStocks = pinnedItems.filter((item) => item.type === "stock");

  // Interleave local and foreign into pages for a 2-column layout
  const allStocks = [...localStocks, ...foreignStocks];
  const pages: StockData[][] = [];
  for (let i = 0; i < allStocks.length; i += STOCKS_PER_PAGE) {
    pages.push(allStocks.slice(i, i + STOCKS_PER_PAGE));
  }

  const carouselPages = pages.map((page, pageIndex) => {
    const pageLocal = page.filter((s) => s.market === "local");
    const pageForeign = page.filter((s) => s.market === "foreign");

    return (
      <div key={pageIndex} className="grid grid-cols-2 gap-3 h-full">
        {/* Local Stocks Column */}
        <div className="flex flex-col min-h-0">
          <div className="flex items-center gap-1.5 mb-1.5">
            <BarChart3 className="w-3.5 h-3.5 text-muted-foreground" />
            <h3 className="text-sm font-semibold text-muted-foreground">
              Local Market
            </h3>
            <span className="text-[10px] text-muted-foreground/60 ml-auto">
              {pageLocal.length} stocks
            </span>
          </div>
          <div className="grid gap-2">
            {pageLocal.map((stock) => (
              <StockCard key={stock.symbol} stock={stock} />
            ))}
          </div>
        </div>

        {/* Foreign Stocks Column */}
        <div className="flex flex-col min-h-0">
          <div className="flex items-center gap-1.5 mb-1.5">
            <Globe className="w-3.5 h-3.5 text-muted-foreground" />
            <h3 className="text-sm font-semibold text-muted-foreground">
              International
            </h3>
            <span className="text-[10px] text-muted-foreground/60 ml-auto">
              {pageForeign.length} stocks
            </span>
          </div>
          <div className="grid gap-2">
            {pageForeign.map((stock) => (
              <StockCard key={stock.symbol} stock={stock} />
            ))}
          </div>
        </div>
      </div>
    );
  });

  return (
    <div className="h-full flex flex-col px-4 pt-1 pb-8">
      {/* Compact Header with inline pinned badges */}
      <div className="flex items-center gap-2 mb-2">
        <div className="w-9 h-9 rounded-lg bg-primary/20 flex items-center justify-center shrink-0">
          <BarChart3 className="w-4.5 h-4.5 text-primary" />
        </div>
        <div className="flex-1 min-w-0">
          <h2 className="text-2xl font-bold text-foreground leading-tight">
            Market Watch
          </h2>
          <p className="text-sm text-muted-foreground">
            Live stock prices and trends
          </p>
        </div>
        {pinnedStocks.length > 0 && <PinnedBadges items={pinnedStocks} />}
      </div>

      {/* Carousel content */}
      <div className="flex-1 min-h-0">
        <ContentCarousel intervalMs={12000} className="h-full">
          {carouselPages}
        </ContentCarousel>
      </div>
    </div>
  );
}
