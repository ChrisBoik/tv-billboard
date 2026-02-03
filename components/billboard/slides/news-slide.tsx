"use client";

import { useEffect, useState, useRef } from "react";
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
        bg-card/60 backdrop-blur-sm rounded-2xl border border-border/30 overflow-hidden
        ${featured ? "p-8" : "p-5"}
      `}
    >
      <div className="flex items-start gap-3 mb-3">
        <span
          className={`
            px-3 py-1 rounded-full text-sm font-medium
            bg-primary/20 text-primary
          `}
        >
          {item.category}
        </span>
        <div className="flex items-center gap-1 text-muted-foreground text-sm ml-auto">
          <Clock className="w-4 h-4" />
          {formatTimeAgo(item.publishedAt)}
        </div>
      </div>

      <h3
        className={`
          font-semibold text-foreground leading-tight mb-3
          ${featured ? "text-4xl" : "text-2xl"}
        `}
      >
        {item.headline}
      </h3>

      <p
        className={`
          text-muted-foreground leading-relaxed
          ${featured ? "text-xl line-clamp-4" : "text-lg line-clamp-2"}
        `}
      >
        {item.excerpt}
      </p>

      <div className="flex items-center justify-between mt-4 pt-4 border-t border-border/30">
        <div className="flex items-center gap-2">
          <Newspaper className="w-4 h-4 text-muted-foreground" />
          <span className="text-muted-foreground">{item.source}</span>
        </div>
        {item.sourceUrl && (
          <div className="flex items-center gap-2 text-primary">
            <QrCode className="w-4 h-4" />
            <span className="text-sm">Scan for full story</span>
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
      }, 500);
    }, 8000); // Change every 8 seconds

    return () => clearInterval(interval);
  }, [news.length]);

  const currentNews = news[currentIndex];

  return (
    <div className="flex-1 flex flex-col">
      <div
        className={`
          flex-1 transition-opacity duration-500
          ${isTransitioning ? "opacity-0" : "opacity-100"}
        `}
      >
        <div className="bg-card/60 backdrop-blur-sm rounded-2xl border border-border/30 p-10 h-full flex flex-col">
          <div className="flex items-start gap-3 mb-4">
            <span className="px-4 py-1.5 rounded-full text-lg font-medium bg-primary/20 text-primary">
              {currentNews.category}
            </span>
            <div className="flex items-center gap-1 text-muted-foreground ml-auto">
              <Clock className="w-5 h-5" />
              <span className="text-lg">{formatTimeAgo(currentNews.publishedAt)}</span>
            </div>
          </div>

          <h3 className="text-5xl font-semibold text-foreground leading-tight mb-6">
            {currentNews.headline}
          </h3>

          <p className="text-2xl text-muted-foreground leading-relaxed flex-1">
            {currentNews.excerpt}
          </p>

          <div className="flex items-center justify-between mt-6 pt-6 border-t border-border/30">
            <div className="flex items-center gap-2">
              <Newspaper className="w-5 h-5 text-muted-foreground" />
              <span className="text-xl text-muted-foreground">{currentNews.source}</span>
            </div>
            <div className="flex items-center gap-2 text-primary">
              <ExternalLink className="w-5 h-5" />
              <span>Read full story</span>
            </div>
          </div>
        </div>
      </div>

      {/* Progress indicators */}
      <div className="flex justify-center gap-2 mt-6">
        {news.map((_, index) => (
          <div
            key={index}
            className={`
              h-1.5 rounded-full transition-all duration-300
              ${index === currentIndex ? "w-8 bg-primary" : "w-2 bg-muted"}
            `}
          />
        ))}
      </div>
    </div>
  );
}

export function NewsSlide({ news, autoScroll = false, slideKey, pinnedItems = [] }: NewsSlideProps) {
  if (autoScroll) {
    return (
      <div className="h-full flex flex-col p-12">
        {/* Header */}
        <div className="flex items-center gap-4 mb-6">
          <div className="w-16 h-16 rounded-2xl bg-primary/20 flex items-center justify-center">
            <Newspaper className="w-8 h-8 text-primary" />
          </div>
          <div>
            <h2 className="text-5xl font-bold text-foreground">News Headlines</h2>
            <p className="text-2xl text-muted-foreground mt-1">
              Stay informed with the latest updates
            </p>
          </div>
        </div>
        
        {/* Pinned badges underneath header */}
        {pinnedItems.length > 0 && (
          <div className="flex justify-center mb-6">
            <PinnedBadges items={pinnedItems} />
          </div>
        )}

        <AutoScrollingNews news={news} key={slideKey} />
      </div>
    );
  }

  // Grid layout for multiple news items
  return (
    <div className="h-full flex flex-col p-12">
      {/* Header */}
      <div className="flex items-center gap-4 mb-6">
        <div className="w-16 h-16 rounded-2xl bg-primary/20 flex items-center justify-center">
          <Newspaper className="w-8 h-8 text-primary" />
        </div>
        <div>
          <h2 className="text-5xl font-bold text-foreground">News Headlines</h2>
          <p className="text-2xl text-muted-foreground mt-1">
            Stay informed with the latest updates
          </p>
        </div>
      </div>
      
      {/* Pinned badges underneath header */}
      {pinnedItems.length > 0 && (
        <div className="flex justify-center mb-6">
          <PinnedBadges items={pinnedItems} />
        </div>
      )}

      {/* Content */}
      <div className="flex-1 grid grid-cols-2 gap-6 overflow-hidden">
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
