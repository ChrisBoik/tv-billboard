"use client";

import { useState, useEffect, useCallback, type ReactNode } from "react";

interface ContentCarouselProps {
  children: ReactNode[];
  intervalMs?: number;
  className?: string;
}

export function ContentCarousel({
  children,
  intervalMs = 10000,
  className = "",
}: ContentCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const childCount = children.length;

  const nextPage = useCallback(() => {
    setIsTransitioning(true);
    setTimeout(() => {
      setActiveIndex((prev) => (prev + 1) % childCount);
      setIsTransitioning(false);
    }, 250);
  }, [childCount]);

  // Auto-advance pages
  useEffect(() => {
    if (childCount <= 1) return;

    const interval = setInterval(() => {
      nextPage();
    }, intervalMs);

    return () => clearInterval(interval);
  }, [intervalMs, nextPage, childCount]);

  // Reset index when children change
  useEffect(() => {
    setActiveIndex(0);
  }, [childCount]);

  if (childCount === 0) return null;
  if (childCount === 1) {
    return (
      <div className={className}>
        {children[0]}
        {/* Single page indicator - just a dot */}
        <div className="fixed bottom-3 left-1/2 -translate-x-1/2 z-30 flex items-center gap-1.5">
          <div className="h-1.5 w-6 rounded-full bg-primary/60" />
        </div>
      </div>
    );
  }

  return (
    <div className={className}>
      {/* Page content with fade transition */}
      <div
        className={`transition-opacity duration-250 ${
          isTransitioning ? "opacity-0" : "opacity-100"
        }`}
      >
        {children[activeIndex]}
      </div>

      {/* Fixed bottom indicator strip */}
      <div className="fixed bottom-3 left-1/2 -translate-x-1/2 z-30 flex items-center gap-1.5 bg-card/70 backdrop-blur-sm rounded-full px-3 py-1.5">
        {children.map((_, index) => (
          <button
            key={index}
            onClick={() => {
              setIsTransitioning(true);
              setTimeout(() => {
                setActiveIndex(index);
                setIsTransitioning(false);
              }, 250);
            }}
            className={`
              h-1.5 rounded-full transition-all duration-300
              ${index === activeIndex ? "w-6 bg-primary" : "w-2 bg-foreground/20"}
            `}
            aria-label={`Go to page ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
