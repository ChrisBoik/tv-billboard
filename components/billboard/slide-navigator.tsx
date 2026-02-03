"use client";

import { useEffect, useState, useCallback } from "react";
import type { SlideType } from "@/lib/billboard-types";
import { CircularProgress } from "./circular-progress";

interface SlideNavigatorProps {
  slides: SlideType[];
  currentSlide: SlideType;
  onSlideChange: (slide: SlideType) => void;
  intervalMs?: number;
  paused?: boolean;
}

const slideLabels: Record<SlideType, string> = {
  birthdays: "Birthdays",
  bulletins: "Bulletins",
  stocks: "Stocks",
  forex: "Forex",
  news: "News",
  video: "Video",
  combined: "Overview",
};

export function SlideNavigator({
  slides,
  currentSlide,
  onSlideChange,
  intervalMs = 15000,
  paused = false,
}: SlideNavigatorProps) {
  const [progress, setProgress] = useState(0);

  const goToNextSlide = useCallback(() => {
    const currentIndex = slides.indexOf(currentSlide);
    const nextIndex = (currentIndex + 1) % slides.length;
    onSlideChange(slides[nextIndex]);
    setProgress(0);
  }, [slides, currentSlide, onSlideChange]);

  useEffect(() => {
    if (paused) return;

    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        const newProgress = prev + (100 / (intervalMs / 100));
        if (newProgress >= 100) {
          // Schedule slide change for next tick to avoid setState during render
          setTimeout(() => goToNextSlide(), 0);
          return 100;
        }
        return newProgress;
      });
    }, 100);

    return () => clearInterval(progressInterval);
  }, [paused, intervalMs, goToNextSlide]);

  // Reset progress when slide changes externally
  useEffect(() => {
    setProgress(0);
  }, [currentSlide]);

  return (
    <div className="flex items-center gap-3">
      {/* Circular progress indicator for active slide - minimal background */}
      <div className="flex items-center gap-2">
        <CircularProgress progress={progress} size={24} strokeWidth={2.5} />
      </div>

      {/* Slide buttons */}
      {slides.map((slide) => {
        const isActive = slide === currentSlide;
        return (
          <button
            key={slide}
            onClick={() => onSlideChange(slide)}
            className={`
              relative px-4 py-2 rounded-full text-sm font-medium transition-all
              ${isActive 
                ? "bg-primary/20 text-primary ring-1 ring-primary/30" 
                : "text-muted-foreground hover:text-foreground hover:bg-foreground/5"
              }
            `}
          >
            {slideLabels[slide]}
          </button>
        );
      })}
    </div>
  );
}
