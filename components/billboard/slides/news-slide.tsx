"use client";

import { useEffect, useState } from "react";
import { Newspaper, ExternalLink, Clock, QrCode } from "lucide-react";
import type { NewsItem, PinnedItem } from "@/lib/billboard-types";
import { PinnedBadges } from "../pinned-badges";

interface NewsSlideProps {
  news: NewsItem[];
  autoScroll?: boolean;
  slideKey?: string | number;
  pinnedItems?: PinnedItem[];
}

function formatTimeAgo(dateString: string) {
  const now = new Date();
  const date = new Date(dateString);
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / (1000 * 60));
  const diffHours = Math.floor(diffMs / (1000 * 60 * 60));

  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  return date.toLocaleDateString();
}

function NewsCard({
  item,
  featured = false,
}: {
  item: NewsItem;
  featured?: boolean;
}) {
  return (
    <div
      className={`
        bg-card/60 backdrop-blur-sm rounded-xl border border-border/30 overflow-hidden
        ${featured ? "p-5" : "p-3"}
      `}
    >
      <div className="flex items-start gap-2 mb-2">
        <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-primary/20 text-primary">
          {item.category}
        </span>
        <div className="flex items-center gap-1 text-muted-foreground text-xs ml-auto">
          <Clock className="w-3 h-3" />
          {formatTimeAgo(item.publishedAt)}
        </div>
      </div>

      <h3
        className={`
          font-semibold text-foreground leading-tight mb-2
          ${featured ? "text-2xl" : "text-base"}
        `}
      >
        {item.headline}
      </h3>

      <p
        className={`
          text-muted-foreground leading-relaxed
          ${featured ? "text-base line-clamp-4" : "text-sm line-clamp-2"}
        `}
      >
        {item.excerpt}
      </p>

      <div className="flex items-center justify-between mt-2.5 pt-2.5 border-t border-border/30">
        <div className="flex items-center gap-1.5">
          <Newspaper className="w-3 h-3 text-muted-foreground" />
          <span className="text-xs text-muted-foreground">{item.source}</span>
        </div>
        {item.sourceUrl && (
          <div className="flex items-center gap-1.5 text-primary">
            <QrCode className="w-3 h-3" />
            <span className="text-[10px]">Scan for full story</span>
          </div>
        )}
      </div>
    </div>
  );
}

function AutoScrollingNews({ news }: { news: NewsItem[] }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsTransitioning(true);
      setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % news.length);
        setIsTransitioning(false);
      }, 300);
    }, 8000);

    return () => clearInterval(interval);
  }, [news.length]);

  const currentNews = news[currentIndex];

  return (
    <div className="flex-1 flex flex-col">
      <div
        className={`
          flex-1 transition-opacity duration-300
          ${isTransitioning ? "opacity-0" : "opacity-100"}
        `}
      >
        <div className="bg-card/60 backdrop-blur-sm rounded-xl border border-border/30 p-6 h-full flex flex-col">
          <div className="flex items-start gap-2 mb-3">
            <span className="px-3 py-1 rounded-full text-sm font-medium bg-primary/20 text-primary">
              {currentNews.category}
            </span>
            <div className="flex items-center gap-1 text-muted-foreground ml-auto">
              <Clock className="w-4 h-4" />
              <span className="text-sm">
                {formatTimeAgo(currentNews.publishedAt)}
              </span>
            </div>
          </div>

          <h3 className="text-3xl font-semibold text-foreground leading-tight mb-4">
            {currentNews.headline}
          </h3>

          <p className="text-lg text-muted-foreground leading-relaxed flex-1">
            {currentNews.excerpt}
          </p>

          <div className="flex items-center justify-between mt-4 pt-4 border-t border-border/30">
            <div className="flex items-center gap-1.5">
              <Newspaper className="w-4 h-4 text-muted-foreground" />
              <span className="text-base text-muted-foreground">
                {currentNews.source}
              </span>
            </div>
            <div className="flex items-center gap-1.5 text-primary">
              <ExternalLink className="w-4 h-4" />
              <span className="text-sm">Read full story</span>
            </div>
          </div>
        </div>
      </div>

      {/* Fixed bottom progress indicators */}
      <div className="fixed bottom-3 left-1/2 -translate-x-1/2 z-30 flex items-center gap-1.5 bg-card/70 backdrop-blur-sm rounded-full px-3 py-1.5">
        {news.map((_, index) => (
          <div
            key={index}
            className={`
              h-1.5 rounded-full transition-all duration-300
              ${index === currentIndex ? "w-6 bg-primary" : "w-2 bg-foreground/20"}
            `}
          />
        ))}
      </div>
    </div>
  );
}

export function NewsSlide({
  news,
  autoScroll = false,
  slideKey,
  pinnedItems = [],
}: NewsSlideProps) {
  if (autoScroll) {
    return (
      <div className="h-full flex flex-col px-4 pt-1 pb-8">
        {/* Compact Header with inline pinned badges */}
        <div className="flex items-center gap-2 mb-2">
          <div className="w-9 h-9 rounded-lg bg-primary/20 flex items-center justify-center shrink-0">
            <Newspaper className="w-4.5 h-4.5 text-primary" />
          </div>
          <div className="flex-1">
            <h2 className="text-2xl font-bold text-foreground leading-tight">
              News Headlines
            </h2>
            <p className="text-sm text-muted-foreground">
              Stay informed with the latest updates
            </p>
          </div>
          {pinnedItems.length > 0 && <PinnedBadges items={pinnedItems} />}
        </div>

        <AutoScrollingNews news={news} key={slideKey} />
      </div>
    );
  }

  // Grid layout for multiple news items
  return (
    <div className="h-full flex flex-col px-4 pt-1 pb-8">
      {/* Compact Header with inline pinned badges */}
      <div className="flex items-center gap-2 mb-2">
        <div className="w-9 h-9 rounded-lg bg-primary/20 flex items-center justify-center shrink-0">
          <Newspaper className="w-4.5 h-4.5 text-primary" />
        </div>
        <div className="flex-1">
          <h2 className="text-2xl font-bold text-foreground leading-tight">
            News Headlines
          </h2>
          <p className="text-sm text-muted-foreground">
            Stay informed with the latest updates
          </p>
        </div>
        {pinnedItems.length > 0 && <PinnedBadges items={pinnedItems} />}
      </div>

      {/* Content */}
      <div className="flex-1 grid grid-cols-2 gap-3 overflow-hidden">
        {/* Featured news */}
        <div className="row-span-2">
          <NewsCard item={news[0]} featured />
        </div>

        {/* Secondary news */}
        {news.slice(1, 3).map((item) => (
          <NewsCard key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
}
