export interface Employee {
  id: string;
  name: string;
  nickname?: string;
  avatar?: string;
  department: string;
  birthDate: string; // ISO date string
}

export interface Bulletin {
  id: string;
  title: string;
  content: string;
  author: string;
  authorAvatar?: string;
  priority: 'normal' | 'important' | 'urgent';
  createdAt: string;
  category: 'announcement' | 'reminder' | 'social' | 'general';
}

export interface StockData {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  currency: string;
  market: 'local' | 'foreign';
}

export interface ForexData {
  pair: string;
  rate: number;
  change: number;
  changePercent: number;
  close: number;
  weeklyHigh: number;
  weeklyLow: number;
  trend: 'up' | 'down' | 'stable';
}

export interface NewsItem {
  id: string;
  headline: string;
  excerpt: string;
  fullStory?: string;
  source: string;
  sourceUrl?: string;
  publishedAt: string;
  category: string;
  imageUrl?: string;
}

export interface VideoContent {
  id: string;
  title: string;
  embedUrl: string;
  platform: 'youtube' | 'vimeo' | 'other';
  isLive: boolean;
  duration?: string;
}

export type SlideType = 
  | 'birthdays'
  | 'bulletins'
  | 'stocks'
  | 'forex'
  | 'news'
  | 'video'
  | 'combined';

export interface PinnedItem {
  type: 'stock' | 'forex';
  symbol: string;
  value: number;
  change: number;
  changePercent: number;
}

export interface QRPosition {
  slide: SlideType;
  position: 'top-right' | 'bottom-left' | 'bottom-right' | 'header' | 'widget';
}
