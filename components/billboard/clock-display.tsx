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
      <div className="text-5xl font-light tracking-tight text-foreground tabular-nums">
        {formatTime(time)}
      </div>
      <div className="text-xl text-muted-foreground mt-1">
        {formatDate(time)}
      </div>
    </div>
  );
}
