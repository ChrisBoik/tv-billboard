"use client";

import { useCallback } from "react"

import { Cake, Gift, PartyPopper } from "lucide-react";
import type { Employee, PinnedItem } from "@/lib/billboard-types";
import { useAutoScroll } from "@/hooks/use-auto-scroll";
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
  
  const diff = Math.ceil((birthday.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
  return diff;
}

function BirthdayCard({ 
  employee, 
  isToday 
}: { 
  employee: Employee; 
  isToday: boolean;
}) {
  const days = getDaysUntil(employee.birthDate);
  
  return (
    <div 
      className={`
        relative flex items-center gap-6 p-6 rounded-2xl
        ${isToday 
          ? "bg-primary/20 border-2 border-primary/50" 
          : "bg-card/60 border border-border/30"
        }
        backdrop-blur-sm
      `}
    >
      {isToday && (
        <div className="absolute -top-3 -right-3">
          <PartyPopper className="w-8 h-8 text-accent" />
        </div>
      )}
      
      {/* Avatar */}
      <div 
        className={`
          w-20 h-20 rounded-full flex items-center justify-center
          text-2xl font-bold shrink-0
          ${isToday 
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
        <h3 className="text-3xl font-semibold text-foreground truncate">
          {employee.nickname || employee.name.split(" ")[0]}
        </h3>
        <p className="text-xl text-muted-foreground mt-1">
          {employee.department}
        </p>
      </div>
      
      {/* Days indicator */}
      <div className="text-right shrink-0">
        {isToday ? (
          <div className="flex items-center gap-2">
            <Cake className="w-8 h-8 text-primary" />
            <span className="text-3xl font-bold text-primary">Today!</span>
          </div>
        ) : (
          <div className="flex items-center gap-2 text-muted-foreground">
            <Gift className="w-6 h-6" />
            <span className="text-2xl font-medium">
              {days === 1 ? "Tomorrow" : `In ${days} days`}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}

export function BirthdaySlide({ employees, slideKey, pinnedItems = [] }: BirthdaySlideProps) {
  const sortedEmployees = [...employees].sort((a, b) => {
    return getDaysUntil(a.birthDate) - getDaysUntil(b.birthDate);
  });

  const todayBirthdays = sortedEmployees.filter(e => getDaysUntil(e.birthDate) === 0);
  const upcomingBirthdays = sortedEmployees.filter(e => getDaysUntil(e.birthDate) > 0);

  // Auto-scroll for upcoming birthdays if more than 3
  const { containerRef } = useAutoScroll({
    enabled: upcomingBirthdays.length > 3,
    speed: 18,
    initialDelay: 3000,
    alternateDirection: true,
    resetKey: slideKey,
    slideId: "birthdays",
  });

  return (
    <div className="h-full flex flex-col p-12">
      {/* Header */}
      <div className="flex items-center gap-4 mb-6">
        <div className="w-16 h-16 rounded-2xl bg-primary/20 flex items-center justify-center">
          <Cake className="w-8 h-8 text-primary" />
        </div>
        <div>
          <h2 className="text-5xl font-bold text-foreground">Birthdays</h2>
          <p className="text-2xl text-muted-foreground mt-1">
            Celebrate with your colleagues
          </p>
        </div>
      </div>
      
      {/* Pinned badges underneath header */}
      {pinnedItems.length > 0 && (
        <div className="flex justify-center mb-6">
          <PinnedBadges items={pinnedItems} />
        </div>
      )}

      {/* Content - Two column layout for independent scroll */}
      <div className="flex-1 flex gap-8 overflow-hidden">
        {/* Left Column - Today's birthdays (static) */}
        {todayBirthdays.length > 0 && (
          <div className="w-1/3 flex flex-col">
            <h3 className="text-2xl font-semibold text-primary flex items-center gap-2 mb-4">
              <PartyPopper className="w-6 h-6" />
              {"Today's Celebrations"}
            </h3>
            <div className="grid gap-4 content-start">
              {todayBirthdays.map((employee) => (
                <BirthdayCard key={employee.id} employee={employee} isToday />
              ))}
            </div>
          </div>
        )}

        {/* Right Column - Upcoming birthdays (scrollable) */}
        {upcomingBirthdays.length > 0 && (
          <div className={`flex flex-col min-h-0 ${todayBirthdays.length > 0 ? "flex-1" : "w-full"}`}>
            <h3 className="text-2xl font-semibold text-muted-foreground mb-4">
              Coming Up
            </h3>
            <div 
              ref={containerRef}
              className="flex-1 overflow-y-auto scrollbar-hide"
            >
              <div className="grid gap-3">
                {upcomingBirthdays.map((employee) => (
                  <BirthdayCard 
                    key={employee.id} 
                    employee={employee} 
                    isToday={false}
                  />
                ))}
              </div>
            </div>
          </div>
        )}

        {employees.length === 0 && (
          <div className="flex-1 flex items-center justify-center">
            <p className="text-2xl text-muted-foreground">
              No upcoming birthdays this week
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
