"use client";

import { useEffect, useState } from "react";

export function ClockDisplay() {
  const [time, setTime] = useState<Date | null>(null);

  useEffect(() => {
    setTime(new Date());
    const interval = setInterval(() => {
      setTime(new Date());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  if (!time) return null;

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    });
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString("en-US", {
      weekday: "long",
      month: "long",
      day: "numeric",
    });
  };

  return (
    <div className="text-right">
      <div
        className="text-2xl font-light tracking-tight text-foreground tabular-nums leading-none"
        suppressHydrationWarning
      >
        {formatTime(time)}
      </div>
      <div className="text-[10px] text-muted-foreground mt-0.5" suppressHydrationWarning>
        {formatDate(time)}
      </div>
    </div>
  );
}
