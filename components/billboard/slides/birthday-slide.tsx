"use client";

import { Cake, Gift, PartyPopper } from "lucide-react";
import type { Employee, PinnedItem } from "@/lib/billboard-types";
import { ContentCarousel } from "../content-carousel";
import { PinnedBadges } from "../pinned-badges";

interface BirthdaySlideProps {
  employees: Employee[];
  slideKey?: string | number;
  pinnedItems?: PinnedItem[];
}

function getInitials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}

function getDaysUntil(dateString: string) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const birthday = new Date(dateString);
  birthday.setFullYear(today.getFullYear());
  birthday.setHours(0, 0, 0, 0);

  const diff = Math.ceil(
    (birthday.getTime() - today.getTime()) / (1000 * 60 * 60 * 24)
  );
  return diff;
}

function BirthdayCard({
  employee,
  isToday,
}: {
  employee: Employee;
  isToday: boolean;
}) {
  const days = getDaysUntil(employee.birthDate);

  return (
    <div
      className={`
        relative flex items-center gap-3 p-3 rounded-xl
        ${
          isToday
            ? "bg-primary/20 border-2 border-primary/50"
            : "bg-card/60 border border-border/30"
        }
        backdrop-blur-sm
      `}
    >
      {isToday && (
        <div className="absolute -top-2 -right-2">
          <PartyPopper className="w-5 h-5 text-accent" />
        </div>
      )}

      {/* Avatar */}
      <div
        className={`
          w-12 h-12 rounded-full flex items-center justify-center
          text-base font-bold shrink-0
          ${
            isToday
              ? "bg-primary text-primary-foreground"
              : "bg-secondary text-secondary-foreground"
          }
        `}
      >
        {employee.avatar ? (
          <img
            src={employee.avatar || "/placeholder.svg"}
            alt={employee.name}
            className="w-full h-full rounded-full object-cover"
          />
        ) : (
          getInitials(employee.name)
        )}
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <h3 className="text-lg font-semibold text-foreground truncate">
          {employee.nickname || employee.name.split(" ")[0]}
        </h3>
        <p className="text-sm text-muted-foreground">
          {employee.department}
        </p>
      </div>

      {/* Days indicator */}
      <div className="text-right shrink-0">
        {isToday ? (
          <div className="flex items-center gap-1.5">
            <Cake className="w-5 h-5 text-primary" />
            <span className="text-lg font-bold text-primary">Today!</span>
          </div>
        ) : (
          <div className="flex items-center gap-1.5 text-muted-foreground">
            <Gift className="w-4 h-4" />
            <span className="text-base font-medium">
              {days === 1 ? "Tomorrow" : `In ${days} days`}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}

const ITEMS_PER_PAGE = 6;

export function BirthdaySlide({
  employees,
  slideKey: _slideKey,
  pinnedItems = [],
}: BirthdaySlideProps) {
  const sortedEmployees = [...employees].sort((a, b) => {
    return getDaysUntil(a.birthDate) - getDaysUntil(b.birthDate);
  });

  const todayBirthdays = sortedEmployees.filter(
    (e) => getDaysUntil(e.birthDate) === 0
  );
  const upcomingBirthdays = sortedEmployees.filter(
    (e) => getDaysUntil(e.birthDate) > 0
  );

  // Build pages of birthday cards
  const allCards = [
    ...todayBirthdays.map((e) => ({ employee: e, isToday: true })),
    ...upcomingBirthdays.map((e) => ({ employee: e, isToday: false })),
  ];

  const pages: { employee: Employee; isToday: boolean }[][] = [];
  for (let i = 0; i < allCards.length; i += ITEMS_PER_PAGE) {
    pages.push(allCards.slice(i, i + ITEMS_PER_PAGE));
  }

  const carouselPages = pages.map((page, pageIndex) => (
    <div key={pageIndex} className="grid grid-cols-2 gap-2">
      {page.map((card) => (
        <BirthdayCard
          key={card.employee.id}
          employee={card.employee}
          isToday={card.isToday}
        />
      ))}
    </div>
  ));

  return (
    <div className="h-full flex flex-col px-4 pt-1 pb-8">
      {/* Compact Header with inline pinned badges */}
      <div className="flex items-center gap-2 mb-2">
        <div className="w-9 h-9 rounded-lg bg-primary/20 flex items-center justify-center shrink-0">
          <Cake className="w-4.5 h-4.5 text-primary" />
        </div>
        <div className="flex-1">
          <h2 className="text-2xl font-bold text-foreground leading-tight">
            Birthdays
          </h2>
          <p className="text-sm text-muted-foreground">
            Celebrate with your colleagues
          </p>
        </div>
        {todayBirthdays.length > 0 && (
          <div className="flex items-center gap-1.5 text-primary mr-2">
            <PartyPopper className="w-4 h-4" />
            <span className="text-sm font-medium">
              {todayBirthdays.length} today!
            </span>
          </div>
        )}
        {pinnedItems.length > 0 && <PinnedBadges items={pinnedItems} />}
      </div>

      {/* Carousel content */}
      <div className="flex-1 min-h-0">
        {allCards.length > 0 ? (
          <ContentCarousel intervalMs={12000} className="h-full">
            {carouselPages}
          </ContentCarousel>
        ) : (
          <div className="flex-1 flex items-center justify-center">
            <p className="text-lg text-muted-foreground">
              No upcoming birthdays this week
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
