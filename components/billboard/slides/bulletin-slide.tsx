"use client";

import { Megaphone, Bell, Calendar, Users, AlertTriangle } from "lucide-react";
import type { Bulletin, PinnedItem } from "@/lib/billboard-types";
import { useAutoScroll } from "@/hooks/use-auto-scroll";
import { PinnedBadges } from "../pinned-badges";

interface BulletinSlideProps {
  bulletins: Bulletin[];
  slideKey?: string | number;
  pinnedItems?: PinnedItem[];
}

const categoryIcons = {
  announcement: Megaphone,
  reminder: Bell,
  social: Users,
  general: Calendar,
};

const priorityStyles = {
  normal: "border-border/30 bg-card/60",
  important: "border-primary/50 bg-primary/10",
  urgent: "border-negative/50 bg-negative/10",
};

function formatTimeAgo(dateString: string) {
  const now = new Date();
  const date = new Date(dateString);
  const diffMs = now.getTime() - date.getTime();
  const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  if (diffHours < 1) return "Just now";
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays === 1) return "Yesterday";
  return `${diffDays} days ago`;
}

function BulletinCard({ bulletin }: { bulletin: Bulletin }) {
  const Icon = categoryIcons[bulletin.category];

  return (
    <div
      className={`
        relative p-6 rounded-2xl backdrop-blur-sm border
        ${priorityStyles[bulletin.priority]}
      `}
    >
      {bulletin.priority === "urgent" && (
        <div className="absolute top-4 right-4">
          <AlertTriangle className="w-6 h-6 text-negative" />
        </div>
      )}

      <div className="flex items-start gap-4">
        {/* Icon */}
        <div
          className={`
            w-14 h-14 rounded-xl flex items-center justify-center shrink-0
            ${bulletin.priority === "urgent" ? "bg-negative/20" : "bg-secondary"}
          `}
        >
          <Icon
            className={`w-7 h-7 ${
              bulletin.priority === "urgent" ? "text-negative" : "text-foreground"
            }`}
          />
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-3 mb-2">
            <span
              className={`
                text-sm font-medium px-3 py-1 rounded-full
                ${bulletin.priority === "urgent" 
                  ? "bg-negative/20 text-negative" 
                  : "bg-secondary text-muted-foreground"
                }
              `}
            >
              {bulletin.category.charAt(0).toUpperCase() + bulletin.category.slice(1)}
            </span>
            <span className="text-sm text-muted-foreground">
              {formatTimeAgo(bulletin.createdAt)}
            </span>
          </div>

          <h3 className="text-2xl font-semibold text-foreground mb-2 line-clamp-1">
            {bulletin.title}
          </h3>

          <p className="text-xl text-muted-foreground leading-relaxed line-clamp-2">
            {bulletin.content}
          </p>

          <p className="text-lg text-muted-foreground mt-3">
            — {bulletin.author}
          </p>
        </div>
      </div>
    </div>
  );
}

export function BulletinSlide({ bulletins, slideKey, pinnedItems = [] }: BulletinSlideProps) {
  // Sort by priority and then by date
  const sortedBulletins = [...bulletins].sort((a, b) => {
    const priorityOrder = { urgent: 0, important: 1, normal: 2 };
    if (priorityOrder[a.priority] !== priorityOrder[b.priority]) {
      return priorityOrder[a.priority] - priorityOrder[b.priority];
    }
    return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
  });

  // Auto-scroll hook - simple continuous scrolling
  const { containerRef } = useAutoScroll({
    enabled: sortedBulletins.length > 3,
    speed: 20,
    initialDelay: 3000,
    alternateDirection: true,
    resetKey: slideKey,
    slideId: "bulletins",
  });

  return (
    <div className="h-full flex flex-col p-12">
      {/* Header */}
      <div className="flex items-center gap-4 mb-6">
        <div className="w-16 h-16 rounded-2xl bg-primary/20 flex items-center justify-center">
          <Megaphone className="w-8 h-8 text-primary" />
        </div>
        <div>
          <h2 className="text-5xl font-bold text-foreground">Company Bulletins</h2>
          <p className="text-2xl text-muted-foreground mt-1">
            Latest announcements and updates
          </p>
        </div>
      </div>
      
      {/* Pinned badges underneath header */}
      {pinnedItems.length > 0 && (
        <div className="flex justify-center mb-6">
          <PinnedBadges items={pinnedItems} />
        </div>
      )}

      {/* Content with auto-scroll */}
      <div 
        ref={containerRef}
        className="flex-1 overflow-y-auto overflow-x-hidden scrollbar-hide"
      >
        <div className="grid gap-5">
          {sortedBulletins.map((bulletin) => (
            <BulletinCard 
              key={bulletin.id} 
              bulletin={bulletin}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
