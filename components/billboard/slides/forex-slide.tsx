"use client";

import { ArrowUpRight, ArrowDownRight, Minus, DollarSign, TrendingUp } from "lucide-react";
import type { ForexData, PinnedItem } from "@/lib/billboard-types";
import { useAutoScroll } from "@/hooks/use-auto-scroll";
import { PinnedBadges } from "../pinned-badges";

interface ForexSlideProps {
  forexData: ForexData[];
  slideKey?: string | number;
  pinnedItems?: PinnedItem[];
}

function TrendIcon({ trend }: { trend: ForexData["trend"] }) {
  switch (trend) {
    case "up":
      return <ArrowUpRight className="w-8 h-8 text-positive" />;
    case "down":
      return <ArrowDownRight className="w-8 h-8 text-negative" />;
    default:
      return <Minus className="w-8 h-8 text-muted-foreground" />;
  }
}

function MiniChart({ trend }: { trend: ForexData["trend"] }) {
  // Simple visual representation of trend
  const points =
    trend === "up"
      ? "M 0 20 L 10 18 L 20 15 L 30 12 L 40 8 L 50 5"
      : trend === "down"
        ? "M 0 5 L 10 8 L 20 12 L 30 15 L 40 18 L 50 20"
        : "M 0 12 L 10 14 L 20 11 L 30 13 L 40 12 L 50 12";

  return (
    <svg width="60" height="25" className="opacity-60">
      <path
        d={points}
        fill="none"
        stroke={trend === "up" ? "var(--positive)" : trend === "down" ? "var(--negative)" : "var(--muted-foreground)"}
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
    <div 
      className="bg-card/60 backdrop-blur-sm rounded-2xl p-6 border border-border/30"
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="flex items-center">
            <span className="text-3xl font-bold text-foreground">{base}</span>
            <span className="text-2xl text-muted-foreground mx-2">/</span>
            <span className="text-3xl font-bold text-muted-foreground">{quote}</span>
          </div>
          <TrendIcon trend={forex.trend} />
        </div>
        <MiniChart trend={forex.trend} />
      </div>

      <div className="flex items-end justify-between">
        <div>
          <span className="text-5xl font-semibold text-foreground tabular-nums">
            {forex.rate.toFixed(forex.rate < 10 ? 4 : 2)}
          </span>
          <div className="flex items-center gap-3 mt-2">
            <span
              className={`text-xl font-medium tabular-nums ${
                isPositive ? "text-positive" : "text-negative"
              }`}
            >
              {isPositive ? "+" : ""}
              {forex.change.toFixed(forex.rate < 10 ? 4 : 2)}
            </span>
            <span
              className={`text-lg tabular-nums ${
                isPositive ? "text-positive" : "text-negative"
              }`}
            >
              ({isPositive ? "+" : ""}
              {forex.changePercent.toFixed(2)}%)
            </span>
          </div>
        </div>

        <div className="text-right text-muted-foreground">
          <div className="text-sm mb-1">Weekly Range</div>
          <div className="flex items-center gap-2 text-lg tabular-nums">
            <span className="text-negative">{forex.weeklyLow.toFixed(2)}</span>
            <span>-</span>
            <span className="text-positive">{forex.weeklyHigh.toFixed(2)}</span>
          </div>
          <div className="text-sm mt-2">
            Close: <span className="text-foreground tabular-nums">{forex.close.toFixed(2)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function createItemRef(index: number) {
  return (el: HTMLDivElement | null) => {
    // Implementation for creating item ref
  };
}

export function ForexSlide({ forexData, slideKey, pinnedItems = [] }: ForexSlideProps) {
  // Only show forex-related pinned items
  const pinnedForex = pinnedItems.filter(item => item.type === "forex");

  // Auto-scroll for overflowing forex pairs
  const { containerRef } = useAutoScroll({
    enabled: forexData.length > 4,
    speed: 22,
    initialDelay: 3000,
    alternateDirection: true,
    resetKey: slideKey,
    slideId: "forex",
  });

  return (
    <div className="h-full flex flex-col p-12">
      {/* Header */}
      <div className="flex items-center gap-4 mb-6">
        <div className="w-16 h-16 rounded-2xl bg-primary/20 flex items-center justify-center">
          <DollarSign className="w-8 h-8 text-primary" />
        </div>
        <div className="flex-1">
          <h2 className="text-5xl font-bold text-foreground">Forex Rates</h2>
          <p className="text-2xl text-muted-foreground mt-1">
            Currency exchange rates and trends
          </p>
        </div>
        <div className="flex items-center gap-2 text-muted-foreground">
          <TrendingUp className="w-5 h-5" />
          <span className="text-lg">Live rates</span>
        </div>
      </div>
      
      {/* Pinned badges underneath header */}
      {pinnedForex.length > 0 && (
        <div className="flex justify-center mb-6">
          <PinnedBadges items={pinnedForex} />
        </div>
      )}

      {/* Content - Grid of forex cards with auto-scroll */}
      <div 
        ref={containerRef}
        className="flex-1 overflow-y-auto scrollbar-hide"
      >
        <div className="grid grid-cols-2 gap-6">
          {forexData.map((forex) => (
            <ForexCard 
              key={forex.pair} 
              forex={forex}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
