"use client";

import {
  Cake,
  TrendingUp,
  TrendingDown,
  Newspaper,
  DollarSign,
} from "lucide-react";
import type { Employee, StockData, ForexData, NewsItem } from "@/lib/billboard-types";
import { WidgetCarousel } from "../widget-carousel";
import { QRWidget } from "../qr-widget";

interface CombinedSlideProps {
  birthdays: Employee[];
  stocks: StockData[];
  forex: ForexData[];
  news: NewsItem[];
}

function getDaysUntil(dateString: string) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const birthday = new Date(dateString);
  birthday.setFullYear(today.getFullYear());
  birthday.setHours(0, 0, 0, 0);
  return Math.ceil((birthday.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
}

function getInitials(name: string) {
  return name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2);
}

// Individual widget components for carousel
function BirthdayWidget({ birthdays }: { birthdays: Employee[] }) {
  const todayBirthdays = birthdays.filter((e) => getDaysUntil(e.birthDate) === 0);
  const upcomingBirthdays = birthdays.filter((e) => getDaysUntil(e.birthDate) > 0).slice(0, 2);
  const displayBirthdays = todayBirthdays.length > 0 ? todayBirthdays.slice(0, 2) : upcomingBirthdays;

  return (
    <div className="h-full flex flex-col">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center">
          <Cake className="w-5 h-5 text-primary" />
        </div>
        <h3 className="text-2xl font-bold text-foreground">Birthdays</h3>
      </div>

      {displayBirthdays.length > 0 ? (
        <div className="space-y-3 flex-1">
          {displayBirthdays.map((emp) => {
            const days = getDaysUntil(emp.birthDate);
            return (
              <div key={emp.id} className="flex items-center gap-3">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold ${
                  days === 0 ? "bg-primary text-primary-foreground" : "bg-secondary text-secondary-foreground"
                }`}>
                  {getInitials(emp.name)}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xl font-semibold text-foreground truncate">
                    {emp.nickname || emp.name.split(" ")[0]}
                  </p>
                  <p className={`text-sm ${days === 0 ? "text-primary" : "text-muted-foreground"}`}>
                    {days === 0 ? "Today!" : days === 1 ? "Tomorrow" : `In ${days} days`}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <p className="text-muted-foreground text-lg">No upcoming birthdays</p>
      )}
    </div>
  );
}

function QRActionWidget() {
  return (
    <div className="h-full flex flex-col">
      <QRWidget variant="full" className="flex-1 !p-0 !bg-transparent !border-0" />
    </div>
  );
}

function NewsWidget({ item, index }: { item: NewsItem; index: number }) {
  return (
    <div className="h-full flex flex-col">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center">
          <Newspaper className="w-5 h-5 text-primary" />
        </div>
        <h3 className="text-2xl font-bold text-foreground">Headlines</h3>
        <span className="text-sm text-muted-foreground ml-auto">{item.source}</span>
      </div>

      <h4 className="text-2xl font-semibold text-foreground leading-tight mb-3 line-clamp-2">
        {item.headline}
      </h4>
      <p className="text-lg text-muted-foreground leading-relaxed line-clamp-2 flex-1">
        {item.excerpt}
      </p>
    </div>
  );
}

function StocksWidget({ stocks, page }: { stocks: StockData[]; page: number }) {
  const startIndex = page * 4;
  const displayStocks = stocks.slice(startIndex, startIndex + 4);

  return (
    <div className="h-full flex flex-col">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center">
          <TrendingUp className="w-5 h-5 text-primary" />
        </div>
        <h3 className="text-2xl font-bold text-foreground">Market Watch</h3>
      </div>

      <div className="grid grid-cols-4 gap-4 flex-1">
        {displayStocks.map((stock) => (
          <div key={stock.symbol} className="bg-secondary/50 rounded-xl p-4">
            <div className="flex items-center justify-between mb-1">
              <span className="text-lg font-bold text-foreground">{stock.symbol}</span>
              {stock.change >= 0 ? (
                <TrendingUp className="w-4 h-4 text-[var(--positive)]" />
              ) : (
                <TrendingDown className="w-4 h-4 text-[var(--negative)]" />
              )}
            </div>
            <div className="text-2xl font-semibold text-foreground tabular-nums">
              {stock.price.toFixed(2)}
            </div>
            <div
              className={`text-sm tabular-nums ${
                stock.change >= 0 ? "text-[var(--positive)]" : "text-[var(--negative)]"
              }`}
            >
              {stock.change >= 0 ? "+" : ""}
              {stock.changePercent.toFixed(2)}%
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ForexWidget({ forex, page }: { forex: ForexData[]; page: number }) {
  const startIndex = page * 2;
  const displayForex = forex.slice(startIndex, startIndex + 2);

  return (
    <div className="h-full flex flex-col">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center">
          <DollarSign className="w-5 h-5 text-primary" />
        </div>
        <h3 className="text-2xl font-bold text-foreground">Forex</h3>
      </div>

      <div className="space-y-4 flex-1">
        {displayForex.map((fx) => (
          <div key={fx.pair} className="flex items-center justify-between">
            <span className="text-xl font-semibold text-foreground">{fx.pair}</span>
            <div className="text-right">
              <div className="text-2xl font-semibold text-foreground tabular-nums">
                {fx.rate.toFixed(fx.rate < 10 ? 4 : 2)}
              </div>
              <div
                className={`text-sm tabular-nums ${
                  fx.change >= 0 ? "text-[var(--positive)]" : "text-[var(--negative)]"
                }`}
              >
                {fx.change >= 0 ? "+" : ""}
                {fx.changePercent.toFixed(2)}%
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function CombinedSlide({ birthdays, stocks, forex, news }: CombinedSlideProps) {
  // Build carousel items for left column (birthdays + QR action)
  const leftCarouselItems = [
    <BirthdayWidget key="birthdays" birthdays={birthdays} />,
    <QRActionWidget key="qr-action" />,
  ];

  // Build carousel items for news (cycle through headlines)
  const newsCarouselItems = news.slice(0, 4).map((item, index) => (
    <NewsWidget key={item.id} item={item} index={index} />
  ));

  // Build carousel items for stocks (pages of 4)
  const stockPages = Math.ceil(stocks.length / 4);
  const stockCarouselItems = Array.from({ length: stockPages }, (_, page) => (
    <StocksWidget key={`stocks-${page}`} stocks={stocks} page={page} />
  ));

  // Build carousel items for forex (pages of 2)
  const forexPages = Math.ceil(forex.length / 2);
  const forexCarouselItems = Array.from({ length: forexPages }, (_, page) => (
    <ForexWidget key={`forex-${page}`} forex={forex} page={page} />
  ));

  return (
    <div className="h-full grid grid-cols-3 grid-rows-2 gap-6 p-12">
      {/* Left Column - Birthdays/QR Carousel */}
      <WidgetCarousel 
        intervalMs={12000}
        className="bg-card/60 backdrop-blur-sm rounded-2xl p-6 border border-border/30"
      >
        {leftCarouselItems}
      </WidgetCarousel>

      {/* News - Top Center, spans 2 columns */}
      <WidgetCarousel 
        intervalMs={10000}
        className="col-span-2 bg-card/60 backdrop-blur-sm rounded-2xl p-6 border border-border/30"
      >
        {newsCarouselItems}
      </WidgetCarousel>

      {/* Stocks - Bottom Left, spans 2 columns */}
      <WidgetCarousel 
        intervalMs={8000}
        className="col-span-2 bg-card/60 backdrop-blur-sm rounded-2xl p-6 border border-border/30"
      >
        {stockCarouselItems}
      </WidgetCarousel>

      {/* Forex - Bottom Right */}
      <WidgetCarousel 
        intervalMs={9000}
        className="bg-card/60 backdrop-blur-sm rounded-2xl p-6 border border-border/30"
      >
        {forexCarouselItems}
      </WidgetCarousel>
    </div>
  );
}
