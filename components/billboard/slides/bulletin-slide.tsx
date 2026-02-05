"use client";

import { Megaphone, Bell, Calendar, Users, AlertTriangle } from "lucide-react";
import type { Bulletin, PinnedItem } from "@/lib/billboard-types";
import { ContentCarousel } from "../content-carousel";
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
        relative p-3 rounded-xl backdrop-blur-sm border
        ${priorityStyles[bulletin.priority]}
      `}
    >
      {bulletin.priority === "urgent" && (
        <div className="absolute top-2.5 right-2.5">
          <AlertTriangle className="w-4 h-4 text-negative" />
        </div>
      )}

      <div className="flex items-start gap-3">
        {/* Icon */}
        <div
          className={`
            w-10 h-10 rounded-lg flex items-center justify-center shrink-0
            ${bulletin.priority === "urgent" ? "bg-negative/20" : "bg-secondary"}
          `}
        >
          <Icon
            className={`w-5 h-5 ${
              bulletin.priority === "urgent" ? "text-negative" : "text-foreground"
            }`}
          />
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span
              className={`
                text-xs font-medium px-2 py-0.5 rounded-full
                ${
                  bulletin.priority === "urgent"
                    ? "bg-negative/20 text-negative"
                    : "bg-secondary text-muted-foreground"
                }
              `}
            >
              {bulletin.category.charAt(0).toUpperCase() +
                bulletin.category.slice(1)}
            </span>
            <span className="text-xs text-muted-foreground">
              {formatTimeAgo(bulletin.createdAt)}
            </span>
          </div>

          <h3 className="text-base font-semibold text-foreground mb-1 line-clamp-1">
            {bulletin.title}
          </h3>

          <p className="text-sm text-muted-foreground leading-relaxed line-clamp-2">
            {bulletin.content}
          </p>

          <p className="text-xs text-muted-foreground mt-1.5">
            — {bulletin.author}
          </p>
        </div>
      </div>
    </div>
  );
}

const ITEMS_PER_PAGE = 4;

export function BulletinSlide({
  bulletins,
  slideKey: _slideKey,
  pinnedItems = [],
}: BulletinSlideProps) {
  // Sort by priority and then by date
  const sortedBulletins = [...bulletins].sort((a, b) => {
    const priorityOrder = { urgent: 0, important: 1, normal: 2 };
    if (priorityOrder[a.priority] !== priorityOrder[b.priority]) {
      return priorityOrder[a.priority] - priorityOrder[b.priority];
    }
    return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
  });

  // Build pages
  const pages: Bulletin[][] = [];
  for (let i = 0; i < sortedBulletins.length; i += ITEMS_PER_PAGE) {
    pages.push(sortedBulletins.slice(i, i + ITEMS_PER_PAGE));
  }

  const carouselPages = pages.map((page, pageIndex) => (
    <div key={pageIndex} className="grid grid-cols-2 gap-2">
      {page.map((bulletin) => (
        <BulletinCard key={bulletin.id} bulletin={bulletin} />
      ))}
    </div>
  ));

  return (
    <div className="h-full flex flex-col px-4 pt-1 pb-8">
      {/* Compact Header with inline pinned badges */}
      <div className="flex items-center gap-2 mb-2">
        <div className="w-9 h-9 rounded-lg bg-primary/20 flex items-center justify-center shrink-0">
          <Megaphone className="w-4.5 h-4.5 text-primary" />
        </div>
        <div className="flex-1">
          <h2 className="text-2xl font-bold text-foreground leading-tight">
            Company Bulletins
          </h2>
          <p className="text-sm text-muted-foreground">
            Latest announcements and updates
          </p>
        </div>
        {pinnedItems.length > 0 && <PinnedBadges items={pinnedItems} />}
      </div>

      {/* Carousel content */}
      <div className="flex-1 min-h-0">
        <ContentCarousel intervalMs={14000} className="h-full">
          {carouselPages}
        </ContentCarousel>
      </div>
    </div>
  );
}
