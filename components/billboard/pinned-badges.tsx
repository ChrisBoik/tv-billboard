"use client";

import { TrendingUp, TrendingDown, Pin } from "lucide-react";
import type { PinnedItem } from "@/lib/billboard-types";

interface PinnedBadgesProps {
  items: PinnedItem[];
}

export function PinnedBadges({ items }: PinnedBadgesProps) {
  if (items.length === 0) return null;

  return (
    <div className="flex items-center gap-2">
      <Pin className="w-3.5 h-3.5 text-muted-foreground" />
      <div className="flex items-center gap-1.5">
        {items.map((item) => (
          <PinnedBadge key={item.symbol} item={item} />
        ))}
      </div>
    </div>
  );
}

function PinnedBadge({ item }: { item: PinnedItem }) {
  const isPositive = item.change >= 0;

  return (
    <div 
      className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-secondary/80 backdrop-blur-sm border border-border/30"
    >
      <span className="text-sm font-semibold text-foreground">
        {item.symbol}
      </span>
      <span className="text-sm tabular-nums text-foreground">
        {item.value < 100 ? item.value.toFixed(2) : item.value.toLocaleString()}
      </span>
      <span 
        className={`flex items-center gap-0.5 text-xs tabular-nums ${
          isPositive ? "text-[var(--positive)]" : "text-[var(--negative)]"
        }`}
      >
        {isPositive ? (
          <TrendingUp className="w-3 h-3" />
        ) : (
          <TrendingDown className="w-3 h-3" />
        )}
        {isPositive ? "+" : ""}{item.changePercent.toFixed(1)}%
      </span>
    </div>
  );
}
