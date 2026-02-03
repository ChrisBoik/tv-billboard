"use client";

import { useState, useEffect, useCallback, type ReactNode } from "react";

interface WidgetCarouselProps {
  children: ReactNode[];
  intervalMs?: number;
  showIndicators?: boolean;
  className?: string;
}

export function WidgetCarousel({
  children,
  intervalMs = 8000,
  showIndicators = true,
  className = "",
}: WidgetCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [progress, setProgress] = useState(0);

  const childCount = children.length;

  const nextSlide = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % childCount);
    setProgress(0);
  }, [childCount]);

  // Auto-advance
  useEffect(() => {
    if (childCount <= 1) return;

    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        const newProgress = prev + (100 / (intervalMs / 100));
        if (newProgress >= 100) {
          nextSlide();
          return 0;
        }
        return newProgress;
      });
    }, 100);

    return () => clearInterval(progressInterval);
  }, [intervalMs, nextSlide, childCount]);

  if (childCount === 0) return null;
  if (childCount === 1) return <div className={className}>{children[0]}</div>;

  return (
    <div className={`relative ${className}`}>
      {/* Content */}
      <div className="h-full">
        {children[activeIndex]}
      </div>

      {/* Indicators */}
      {showIndicators && (
        <div className="absolute bottom-2 right-2 flex items-center gap-1.5">
          {children.map((_, index) => (
            <button
              key={index}
              onClick={() => {
                setActiveIndex(index);
                setProgress(0);
              }}
              className="relative w-6 h-1.5 rounded-full overflow-hidden bg-foreground/20 transition-all"
              aria-label={`Go to slide ${index + 1}`}
            >
              {index === activeIndex && (
                <div
                  className="absolute inset-y-0 left-0 bg-primary rounded-full transition-all duration-100"
                  style={{ width: `${progress}%` }}
                />
              )}
              {index < activeIndex && (
                <div className="absolute inset-0 bg-primary/60 rounded-full" />
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
