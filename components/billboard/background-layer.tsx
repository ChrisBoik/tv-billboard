"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

interface BackgroundLayerProps {
  images: string[];
  intervalMs?: number;
  blur?: boolean;
}

export function BackgroundLayer({
  images,
  intervalMs = 60000,
  blur = true,
}: BackgroundLayerProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  useEffect(() => {
    if (images.length <= 1) return;

    const interval = setInterval(() => {
      setIsTransitioning(true);
      setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % images.length);
        setIsTransitioning(false);
      }, 1000);
    }, intervalMs);

    return () => clearInterval(interval);
  }, [images.length, intervalMs]);

  return (
    <div className="fixed inset-0 -z-10">
      {/* Current background */}
      <div
        className={`
          absolute inset-0 transition-opacity duration-1000
          ${isTransitioning ? "opacity-0" : "opacity-100"}
        `}
      >
        <Image
          src={images[currentIndex] || "/placeholder.svg"}
          alt="Background"
          fill
          className={`object-cover ${blur ? "blur-sm scale-105" : ""}`}
          priority
        />
      </div>

      {/* Next background (preloaded) */}
      <div
        className={`
          absolute inset-0 transition-opacity duration-1000
          ${isTransitioning ? "opacity-100" : "opacity-0"}
        `}
      >
        <Image
          src={images[(currentIndex + 1) % images.length] || "/placeholder.svg"}
          alt="Background"
          fill
          className={`object-cover ${blur ? "blur-sm scale-105" : ""}`}
        />
      </div>

      {/* Dark overlay for readability */}
      <div className="absolute inset-0 bg-background/80" />
    </div>
  );
}
