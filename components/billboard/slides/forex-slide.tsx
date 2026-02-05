"use client";

import { ArrowUpRight, ArrowDownRight, Minus, DollarSign, TrendingUp } from "lucide-react";
import type { ForexData, PinnedItem } from "@/lib/billboard-types";
import { ContentCarousel } from "../content-carousel";
import { PinnedBadges } from "../pinned-badges";

interface ForexSlideProps {
  forexData: ForexData[];
  slideKey?: string | number;
  pinnedItems?: PinnedItem[];
}

function TrendIcon({ trend }: { trend: ForexData["trend"] }) {
  switch (trend) {
    case "up":
      return <ArrowUpRight className="w-5 h-5 text-positive" />;
    case "down":
      return <ArrowDownRight className="w-5 h-5 text-negative" />;
    default:
      return <Minus className="w-5 h-5 text-muted-foreground" />;
  }
}

function MiniChart({ trend }: { trend: ForexData["trend"] }) {
  const points =
    trend === "up"
      ? "M 0 20 L 10 18 L 20 15 L 30 12 L 40 8 L 50 5"
      : trend === "down"
        ? "M 0 5 L 10 8 L 20 12 L 30 15 L 40 18 L 50 20"
        : "M 0 12 L 10 14 L 20 11 L 30 13 L 40 12 L 50 12";

  return (
    <svg width="48" height="20" className="opacity-60">
      <path
        d={points}
        fill="none"
        stroke={
          trend === "up"
            ? "var(--positive)"
            : trend === "down"
              ? "var(--negative)"
              : "var(--muted-foreground)"
        }
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function ForexCard({ forex }: { forex: ForexData }) {
  const isPositive = forex.change >= 0;
  const [base, quote] = forex.pair.split("/");

  return (
    <div className="bg-card/60 backdrop-blur-sm rounded-xl p-3 border border-border/30">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <div className="flex items-center">
            <span className="text-xl font-bold text-foreground">{base}</span>
            <span className="text-base text-muted-foreground mx-1">/</span>
            <span className="text-xl font-bold text-muted-foreground">
              {quote}
            </span>
          </div>
          <TrendIcon trend={forex.trend} />
        </div>
        <MiniChart trend={forex.trend} />
      </div>

      <div className="flex items-end justify-between">
        <div>
          <span className="text-2xl font-semibold text-foreground tabular-nums">
            {forex.rate.toFixed(forex.rate < 10 ? 4 : 2)}
          </span>
          <div className="flex items-center gap-2 mt-1">
            <span
              className={`text-sm font-medium tabular-nums ${
                isPositive ? "text-positive" : "text-negative"
              }`}
            >
              {isPositive ? "+" : ""}
              {forex.change.toFixed(forex.rate < 10 ? 4 : 2)}
            </span>
            <span
              className={`text-xs tabular-nums ${
                isPositive ? "text-positive" : "text-negative"
              }`}
            >
              ({isPositive ? "+" : ""}
              {forex.changePercent.toFixed(2)}%)
            </span>
          </div>
        </div>

        <div className="text-right text-muted-foreground">
          <div className="text-[10px] mb-0.5">Weekly Range</div>
          <div className="flex items-center gap-1.5 text-sm tabular-nums">
            <span className="text-negative">
              {forex.weeklyLow.toFixed(2)}
            </span>
            <span>-</span>
            <span className="text-positive">
              {forex.weeklyHigh.toFixed(2)}
            </span>
          </div>
          <div className="text-[10px] mt-1">
            Close:{" "}
            <span className="text-foreground tabular-nums">
              {forex.close.toFixed(2)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

const ITEMS_PER_PAGE = 6; // 3 rows x 2 cols

export function ForexSlide({
  forexData,
  slideKey: _slideKey,
  pinnedItems = [],
}: ForexSlideProps) {
  const pinnedForex = pinnedItems.filter((item) => item.type === "forex");

  // Build pages
  const pages: ForexData[][] = [];
  for (let i = 0; i < forexData.length; i += ITEMS_PER_PAGE) {
    pages.push(forexData.slice(i, i + ITEMS_PER_PAGE));
  }

  const carouselPages = pages.map((page, pageIndex) => (
    <div key={pageIndex} className="grid grid-cols-2 gap-2">
      {page.map((forex) => (
        <ForexCard key={forex.pair} forex={forex} />
      ))}
    </div>
  ));

  return (
    <div className="h-full flex flex-col px-4 pt-1 pb-8">
      {/* Compact Header with inline pinned badges */}
      <div className="flex items-center gap-2 mb-2">
        <div className="w-9 h-9 rounded-lg bg-primary/20 flex items-center justify-center shrink-0">
          <DollarSign className="w-4.5 h-4.5 text-primary" />
        </div>
        <div className="flex-1">
          <h2 className="text-2xl font-bold text-foreground leading-tight">
            Forex Rates
          </h2>
          <p className="text-sm text-muted-foreground">
            Currency exchange rates and trends
          </p>
        </div>
        <div className="flex items-center gap-1.5 text-muted-foreground mr-3">
          <TrendingUp className="w-3.5 h-3.5" />
          <span className="text-xs">Live rates</span>
        </div>
        {pinnedForex.length > 0 && <PinnedBadges items={pinnedForex} />}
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
