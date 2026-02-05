/**
 * Data fetching functions for each slide type.
 *
 * Currently returns mock data. When real APIs are integrated, swap in
 * fetch calls here. Each function returns the typed data the slides expect.
 *
 * Usage:
 *   const stocks = await fetchStocks();
 *   const news = await fetchNews();
 */

import type {
  Employee,
  Bulletin,
  StockData,
  ForexData,
  NewsItem,
} from "./billboard-types";
import {
  mockEmployees,
  mockBulletins,
  mockStocks,
  mockForex,
  mockNews,
} from "./mock-data";

// ── Stocks ──────────────────────────────────────────────────────────────────
// TODO: Replace with real API call, e.g. Alpha Vantage, Yahoo Finance, etc.
export async function fetchStocks(): Promise<StockData[]> {
  // Example future implementation:
  // const res = await fetch("https://api.example.com/stocks?symbols=...");
  // const data = await res.json();
  // return data.map(transformToStockData);
  return mockStocks;
}

// ── Forex ───────────────────────────────────────────────────────────────────
// TODO: Replace with real API call, e.g. ExchangeRate-API, Open Exchange Rates
export async function fetchForex(): Promise<ForexData[]> {
  return mockForex;
}

// ── News ────────────────────────────────────────────────────────────────────
// TODO: Replace with real API call, e.g. NewsAPI, GNews, MediaStack
export async function fetchNews(): Promise<NewsItem[]> {
  return mockNews;
}

// ── Birthdays ───────────────────────────────────────────────────────────────
// TODO: Replace with internal HR API or database call
export async function fetchBirthdays(): Promise<Employee[]> {
  return mockEmployees;
}

// ── Bulletins ───────────────────────────────────────────────────────────────
// TODO: Replace with internal CMS or database call
export async function fetchBulletins(): Promise<Bulletin[]> {
  return mockBulletins;
}
