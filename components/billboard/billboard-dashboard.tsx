"use client";

import { useState, useEffect } from "react";
import type { SlideType } from "@/lib/billboard-types";
import {
  mockEmployees,
  mockBulletins,
  mockStocks,
  mockForex,
  mockNews,
  mockVideo,
  mockPinnedItems,
  backgroundImages,
} from "@/lib/mock-data";

import { BackgroundLayer } from "./background-layer";
import { ClockDisplay } from "./clock-display";
import { QROverlay } from "./qr-overlay";
import { SlideNavigator } from "./slide-navigator";
import {
  BirthdaySlide,
  BulletinSlide,
  StocksSlide,
  ForexSlide,
  NewsSlide,
  VideoSlide,
  CombinedSlide,
} from "./slides";

const SLIDE_ORDER: SlideType[] = [
  "combined",
  "birthdays",
  "bulletins",
  "stocks",
  "forex",
  "news",
  // "video"
];

const SLIDE_DURATIONS: Record<SlideType, number> = {
  combined: 25000,
  birthdays: 18000,
  bulletins: 22000,
  stocks: 18000,
  forex: 18000,
  news: 28000,
  video: 60000,
};

export function BillboardDashboard() {
  const [currentSlide, setCurrentSlide] = useState<SlideType>("combined");
  const [isPaused, setIsPaused] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [slideVisitCount, setSlideVisitCount] = useState(0);

  const handleSlideChange = (slide: SlideType) => {
    if (slide === currentSlide) return;
    // Unfocus any focused element (nav items, buttons) to prevent stale focus rings
    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentSlide(slide);
      setIsTransitioning(false);
      setSlideVisitCount((prev) => prev + 1);
    }, 300);
  };

  // Auto-advance slides
  useEffect(() => {
    if (isPaused) return;

    const duration = SLIDE_DURATIONS[currentSlide];
    const timeout = setTimeout(() => {
      const currentIndex = SLIDE_ORDER.indexOf(currentSlide);
      const nextIndex = (currentIndex + 1) % SLIDE_ORDER.length;
      handleSlideChange(SLIDE_ORDER[nextIndex]);
    }, duration);

    return () => clearTimeout(timeout);
  }, [currentSlide, isPaused]);

  // Keyboard navigation - only for web/desktop
  // On TV/mobile, use native navigation (tap buttons or D-Pad focus)
  useEffect(() => {
    // Detect if running in Capacitor (native app)
    const isNativeApp = typeof window !== 'undefined' &&
      (window.navigator.userAgent.includes('CapacitorAndroid') ||
        window.navigator.userAgent.includes('CapacitoriOS'));

    if (isNativeApp) return; // Skip keyboard listeners on native platforms

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === " ") {
        e.preventDefault();
        setIsPaused((p) => !p);
      }
      // Arrow key navigation removed - use button focus + Enter on TV/native
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [currentSlide]);

  const renderSlide = () => {
    switch (currentSlide) {
      case "birthdays":
        return (
          <BirthdaySlide
            employees={mockEmployees}
            slideKey={slideVisitCount}
            pinnedItems={mockPinnedItems}
          />
        );
      case "bulletins":
        return (
          <BulletinSlide
            bulletins={mockBulletins}
            slideKey={slideVisitCount}
            pinnedItems={mockPinnedItems}
          />
        );
      case "stocks":
        return (
          <StocksSlide
            stocks={mockStocks}
            slideKey={slideVisitCount}
            pinnedItems={mockPinnedItems}
          />
        );
      case "forex":
        return (
          <ForexSlide
            forexData={mockForex}
            slideKey={slideVisitCount}
            pinnedItems={mockPinnedItems}
          />
        );
      case "news":
        return (
          <NewsSlide
            news={mockNews}
            autoScroll
            slideKey={slideVisitCount}
            pinnedItems={mockPinnedItems}
          />
        );
      case "video":
        return <VideoSlide video={mockVideo} />;
      case "combined":
      default:
        return (
          <CombinedSlide
            birthdays={mockEmployees}
            stocks={mockStocks}
            forex={mockForex}
            news={mockNews}
          />
        );
    }
  };

  return (
    <div className="h-screen w-screen overflow-hidden relative">
      {/* Background */}
      <BackgroundLayer images={backgroundImages} intervalMs={120000} blur />

      {/* Header - Compact single-row layout */}
      <header className="absolute top-0 left-0 right-0 z-40 px-4 pt-2">
        <div className="flex items-center justify-between">
          {/* Company Logo/Name - compact */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <span className="text-sm font-bold text-primary-foreground">A</span>
            </div>
            <div>
              <h1 className="text-base font-bold text-foreground leading-tight">Acme Corp</h1>
              <p className="text-[10px] text-muted-foreground">Internal Billboard</p>
            </div>
          </div>

          {/* Navigation row */}
          <div className="flex justify-center">
            <SlideNavigator
              slides={SLIDE_ORDER}
              currentSlide={currentSlide}
              onSlideChange={handleSlideChange}
              intervalMs={SLIDE_DURATIONS[currentSlide]}
              paused={isPaused}
            />
          </div>

          {/* Clock - compact */}
          <ClockDisplay />
        </div>
      </header>

      {/* Main Content - compact top padding, bottom clearance for carousel indicator */}
      <main
        className={`
          h-full pt-16 pb-0 transition-opacity duration-300
          ${isTransitioning ? "opacity-0" : "opacity-100"}
        `}
      >
        {renderSlide()}
      </main>

      {/* QR Overlay - positioned per slide */}
      <QROverlay currentSlide={currentSlide} />

      {/* Pause indicator */}
      {isPaused && (
        <div className="fixed bottom-8 right-8 z-50 bg-card/90 backdrop-blur px-4 py-2 rounded-full text-sm text-muted-foreground">
          Paused (Press Space to resume)
        </div>
      )}
    </div>
  );
}
