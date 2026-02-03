"use client";

import { QrCode, UserCircle, MessageSquare } from "lucide-react";

interface QRWidgetProps {
  variant?: "compact" | "full";
  className?: string;
}

export function QRWidget({ variant = "compact", className = "" }: QRWidgetProps) {
  // Generate a simple QR code pattern (placeholder - in production use a real QR library)
  const qrPattern = Array.from({ length: 7 }, (_, row) =>
    Array.from({ length: 7 }, (_, col) => {
      if (row < 3 && col < 3) return true;
      if (row < 3 && col > 3) return true;
      if (row > 3 && col < 3) return true;
      return Math.random() > 0.5;
    })
  );

  if (variant === "compact") {
    return (
      <div className={`flex items-center gap-3 ${className}`}>
        <div className="bg-foreground p-1.5 rounded-md shrink-0">
          <div className="grid grid-cols-7 gap-px w-12 h-12">
            {qrPattern.flat().map((filled, i) => (
              <div
                key={i}
                className={`w-full h-full ${filled ? "bg-background" : "bg-foreground"}`}
              />
            ))}
          </div>
        </div>
        <div className="min-w-0">
          <p className="text-sm font-medium text-foreground truncate">
            Scan to interact
          </p>
          <p className="text-xs text-muted-foreground">
            Update profile or post
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className={`bg-card/60 backdrop-blur-sm rounded-2xl p-5 border border-border/30 ${className}`}>
      <div className="flex items-center gap-3 mb-4">
        <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center">
          <QrCode className="w-4 h-4 text-primary" />
        </div>
        <h3 className="text-lg font-bold text-foreground">Quick Actions</h3>
      </div>
      
      <div className="flex items-start gap-4">
        <div className="bg-foreground p-2 rounded-lg shrink-0">
          <div className="grid grid-cols-7 gap-0.5 w-16 h-16">
            {qrPattern.flat().map((filled, i) => (
              <div
                key={i}
                className={`w-full h-full ${filled ? "bg-background" : "bg-foreground"}`}
              />
            ))}
          </div>
        </div>
        
        <div className="flex-1 space-y-2">
          <div className="flex items-center gap-2 text-foreground">
            <UserCircle className="w-4 h-4 text-primary" />
            <span className="text-sm">Update your profile</span>
          </div>
          <div className="flex items-center gap-2 text-foreground">
            <MessageSquare className="w-4 h-4 text-primary" />
            <span className="text-sm">Post a message</span>
          </div>
          <p className="text-xs text-muted-foreground mt-2">
            billboard.company.com/profile
          </p>
        </div>
      </div>
    </div>
  );
}
