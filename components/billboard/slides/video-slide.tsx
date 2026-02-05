"use client";

import { Play, Radio, Clock } from "lucide-react";
import type { VideoContent } from "@/lib/billboard-types";

interface VideoSlideProps {
  video: VideoContent;
}

export function VideoSlide({ video }: VideoSlideProps) {
  return (
    <div className="h-full flex flex-col px-6 pt-2 pb-2">
      {/* Minimal Header - just title and live badge */}
      <div className="flex items-center gap-3 mb-2">
        <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center shrink-0">
          <Play className="w-5 h-5 text-primary" />
        </div>
        <h2 className="text-2xl font-bold text-foreground">Featured Video</h2>
        {video.isLive && (
          <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-negative/20 text-negative">
            <Radio className="w-4 h-4 animate-pulse" />
            <span className="text-sm font-semibold">LIVE</span>
          </span>
        )}
        {video.duration && (
          <div className="flex items-center gap-1.5 text-muted-foreground ml-auto">
            <Clock className="w-4 h-4" />
            <span className="text-sm">{video.duration}</span>
          </div>
        )}
      </div>

      {/* Video embed - maximized */}
      <div className="flex-1 rounded-xl overflow-hidden bg-card/60 border border-border/30">
        <iframe
          src={`${video.embedUrl}${video.embedUrl.includes('?') ? '&' : '?'}autoplay=1&mute=1`}
          title={video.title}
          className="w-full h-full"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>

      {/* Subtitle below video */}
      <div className="mt-2 flex items-center justify-center gap-3 text-muted-foreground">
        <span className="text-base font-medium text-foreground">{video.title}</span>
        <span className="text-sm">•</span>
        <span className="text-sm">
          {video.platform.charAt(0).toUpperCase() + video.platform.slice(1)}
        </span>
        {video.isLive && (
          <span className="text-sm">• Streaming now</span>
        )}
      </div>
    </div>
  );
}
