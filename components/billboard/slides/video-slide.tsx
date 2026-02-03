"use client";

import { Play, Radio, Clock } from "lucide-react";
import type { VideoContent } from "@/lib/billboard-types";

interface VideoSlideProps {
  video: VideoContent;
}

export function VideoSlide({ video }: VideoSlideProps) {
  return (
    <div className="h-full flex flex-col p-12">
      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        <div className="w-16 h-16 rounded-2xl bg-primary/20 flex items-center justify-center">
          <Play className="w-8 h-8 text-primary" />
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-3">
            <h2 className="text-5xl font-bold text-foreground">Featured Video</h2>
            {video.isLive && (
              <span className="flex items-center gap-2 px-4 py-2 rounded-full bg-negative/20 text-negative">
                <Radio className="w-5 h-5 animate-pulse" />
                <span className="text-lg font-semibold">LIVE</span>
              </span>
            )}
          </div>
          <p className="text-2xl text-muted-foreground mt-1">{video.title}</p>
        </div>
        {video.duration && (
          <div className="flex items-center gap-2 text-muted-foreground">
            <Clock className="w-5 h-5" />
            <span className="text-lg">{video.duration}</span>
          </div>
        )}
      </div>

      {/* Video embed */}
      <div className="flex-1 rounded-2xl overflow-hidden bg-card/60 border border-border/30">
        <iframe
          src={`${video.embedUrl}${video.embedUrl.includes('?') ? '&' : '?'}autoplay=1&mute=1`}
          title={video.title}
          className="w-full h-full"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>

      {/* Footer */}
      <div className="mt-6 flex items-center justify-center gap-4 text-muted-foreground">
        <span className="text-lg">
          {video.platform.charAt(0).toUpperCase() + video.platform.slice(1)} video
        </span>
        {video.isLive && (
          <span className="text-lg">• Streaming now</span>
        )}
      </div>
    </div>
  );
}
