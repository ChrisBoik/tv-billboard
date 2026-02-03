"use client";

import { QrCode, UserCircle } from "lucide-react";
import type { SlideType } from "@/lib/billboard-types";

interface QROverlayProps {
  currentSlide: SlideType;
  hideOnSlides?: SlideType[];
}

// Position mapping per slide - places QR in whitespace areas
const slidePositions: Record<SlideType, { className: string; compact: boolean }> = {
  combined: { className: "hidden", compact: false }, // Hidden - QR embedded in widget carousel
  birthdays: { className: "top-28 right-8", compact: false },
  bulletins: { className: "top-28 right-8", compact: false },
  stocks: { className: "bottom-8 left-8", compact: true },
  forex: { className: "bottom-8 left-8", compact: true },
  news: { className: "top-28 right-8", compact: false },
  video: { className: "bottom-8 right-8", compact: true },
};

export function QROverlay({ currentSlide, hideOnSlides = ["combined"] }: QROverlayProps) {
  if (hideOnSlides.includes(currentSlide)) {
    return null;
  }

  const { className: positionClass, compact } = slidePositions[currentSlide];

  // Generate a simple QR code pattern (placeholder - in production use a real QR library)
  const qrPattern = Array.from({ length: 7 }, (_, row) =>
    Array.from({ length: 7 }, (_, col) => {
      // Corner patterns
      if (row < 3 && col < 3) return true;
      if (row < 3 && col > 3) return true;
      if (row > 3 && col < 3) return true;
      // Random center pattern
      return Math.random() > 0.5;
    })
  );

  if (compact) {
    return (
      <div className={`fixed ${positionClass} z-50`}>
        <div className="bg-card/80 backdrop-blur-md rounded-xl p-3 border border-border/40 shadow-lg">
          <div className="flex items-center gap-3">
            <div className="bg-foreground p-1.5 rounded-md">
              <div className="grid grid-cols-7 gap-px w-12 h-12">
                {qrPattern.flat().map((filled, i) => (
                  <div
                    key={i}
                    className={`w-full h-full ${filled ? "bg-background" : "bg-foreground"}`}
                  />
                ))}
              </div>
            </div>
            <div>
              <p className="text-sm font-medium text-foreground">Scan to interact</p>
              <p className="text-xs text-muted-foreground">Update profile</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`fixed ${positionClass} z-50`}>
      <div className="bg-card/90 backdrop-blur-md rounded-2xl p-5 border border-border/50 shadow-2xl">
        <div className="flex items-start gap-4">
          {/* QR Code */}
          <div className="bg-foreground p-2 rounded-lg">
            <div className="grid grid-cols-7 gap-0.5 w-20 h-20">
              {qrPattern.flat().map((filled, i) => (
                <div
                  key={i}
                  className={`w-full h-full ${filled ? "bg-background" : "bg-foreground"}`}
                />
              ))}
            </div>
          </div>
          
          {/* Text */}
          <div className="flex flex-col justify-center">
            <div className="flex items-center gap-2 text-foreground mb-1">
              <UserCircle className="w-5 h-5 text-primary" />
              <span className="text-lg font-semibold">Update Your Profile</span>
            </div>
            <p className="text-sm text-muted-foreground max-w-[180px] leading-relaxed">
              Scan to add your birthday, photo, or post a message
            </p>
            <div className="flex items-center gap-1 mt-2 text-xs text-muted-foreground">
              <QrCode className="w-3 h-3" />
              <span>billboard.company.com/profile</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
