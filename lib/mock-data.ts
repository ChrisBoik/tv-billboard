import type { Employee, Bulletin, StockData, ForexData, NewsItem, VideoContent, PinnedItem } from './billboard-types';

// Helper to get upcoming birthdays (within next 7 days)
const today = new Date();
const getUpcomingDate = (daysFromNow: number) => {
  const date = new Date(today);
  date.setDate(date.getDate() + daysFromNow);
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
};

export const mockEmployees: Employee[] = [
  {
    id: '1',
    name: 'Sarah Chen',
    nickname: 'Sarah',
    department: 'Engineering',
    birthDate: getUpcomingDate(0), // Today
  },
  {
    id: '2',
    name: 'Michael Rodriguez',
    nickname: 'Mike',
    department: 'Marketing',
    birthDate: getUpcomingDate(1),
  },
  {
    id: '3',
    name: 'Emma Thompson',
    department: 'Design',
    birthDate: getUpcomingDate(3),
  },
  {
    id: '4',
    name: 'James Park',
    nickname: 'JP',
    department: 'Sales',
    birthDate: getUpcomingDate(5),
  },
  {
    id: '5',
    name: 'Lisa Wang',
    nickname: 'Lisa',
    department: 'Finance',
    birthDate: getUpcomingDate(6),
  },
  {
    id: '6',
    name: 'David Miller',
    department: 'Operations',
    birthDate: getUpcomingDate(7),
  },
  {
    id: '7',
    name: 'Anna Kowalski',
    nickname: 'Annie',
    department: 'HR',
    birthDate: getUpcomingDate(9),
  },
  {
    id: '8',
    name: 'Robert Johnson',
    nickname: 'Rob',
    department: 'Engineering',
    birthDate: getUpcomingDate(12),
  },
];

export const mockBulletins: Bulletin[] = [
  {
    id: '1',
    title: 'Q1 All-Hands Meeting',
    content: 'Join us this Friday at 2PM in the main conference hall for our quarterly all-hands meeting. Refreshments will be provided.',
    author: 'HR Team',
    priority: 'important',
    createdAt: new Date().toISOString(),
    category: 'announcement',
  },
  {
    id: '2',
    title: 'Office Closure Reminder',
    content: 'The office will be closed on Monday for the public holiday. Please ensure all critical tasks are completed by Friday.',
    author: 'Operations',
    priority: 'normal',
    createdAt: new Date(Date.now() - 86400000).toISOString(),
    category: 'reminder',
  },
  {
    id: '3',
    title: 'Team Lunch This Thursday',
    content: 'Marketing team is hosting a lunch for everyone! Sign up on the shared doc by Wednesday.',
    author: 'Marketing Team',
    priority: 'normal',
    createdAt: new Date(Date.now() - 172800000).toISOString(),
    category: 'social',
  },
  {
    id: '4',
    title: 'New Parking Policy',
    content: 'Starting next month, all employees must register their vehicles. Contact facilities for your parking tag.',
    author: 'Facilities',
    priority: 'urgent',
    createdAt: new Date(Date.now() - 259200000).toISOString(),
    category: 'announcement',
  },
  {
    id: '5',
    title: 'IT System Maintenance',
    content: 'Scheduled maintenance window this Saturday from 2AM-6AM. Some services may be unavailable during this time.',
    author: 'IT Department',
    priority: 'normal',
    createdAt: new Date(Date.now() - 345600000).toISOString(),
    category: 'reminder',
  },
  {
    id: '6',
    title: 'Wellness Week Activities',
    content: 'Join us for yoga sessions, health screenings, and nutrition workshops throughout next week.',
    author: 'HR Wellness',
    priority: 'normal',
    createdAt: new Date(Date.now() - 432000000).toISOString(),
    category: 'social',
  },
];

export const mockStocks: StockData[] = [
  { symbol: 'AAPL', name: 'Apple Inc.', price: 178.52, change: 2.34, changePercent: 1.33, currency: 'USD', market: 'foreign' },
  { symbol: 'MSFT', name: 'Microsoft', price: 378.91, change: -1.23, changePercent: -0.32, currency: 'USD', market: 'foreign' },
  { symbol: 'GOOGL', name: 'Alphabet', price: 141.80, change: 3.45, changePercent: 2.49, currency: 'USD', market: 'foreign' },
  { symbol: 'NPN', name: 'Naspers', price: 3245.00, change: 45.00, changePercent: 1.41, currency: 'ZAR', market: 'local' },
  { symbol: 'SOL', name: 'Sasol', price: 142.35, change: -2.15, changePercent: -1.49, currency: 'ZAR', market: 'local' },
  { symbol: 'SHP', name: 'Shoprite', price: 267.89, change: 5.67, changePercent: 2.16, currency: 'ZAR', market: 'local' },
  { symbol: 'TSLA', name: 'Tesla', price: 248.50, change: 8.90, changePercent: 3.72, currency: 'USD', market: 'foreign' },
  { symbol: 'AMZN', name: 'Amazon', price: 178.25, change: -0.45, changePercent: -0.25, currency: 'USD', market: 'foreign' },
  { symbol: 'MTN', name: 'MTN Group', price: 89.45, change: 1.23, changePercent: 1.39, currency: 'ZAR', market: 'local' },
  { symbol: 'VOD', name: 'Vodacom', price: 112.30, change: -0.85, changePercent: -0.75, currency: 'ZAR', market: 'local' },
  { symbol: 'NVDA', name: 'NVIDIA', price: 875.50, change: 25.30, changePercent: 2.98, currency: 'USD', market: 'foreign' },
  { symbol: 'META', name: 'Meta', price: 485.20, change: 8.45, changePercent: 1.77, currency: 'USD', market: 'foreign' },
];

export const mockForex: ForexData[] = [
  { pair: 'USD/ZAR', rate: 18.45, change: 0.12, changePercent: 0.65, close: 18.33, weeklyHigh: 18.67, weeklyLow: 18.12, trend: 'up' },
  { pair: 'EUR/ZAR', rate: 19.92, change: -0.08, changePercent: -0.40, close: 20.00, weeklyHigh: 20.15, weeklyLow: 19.78, trend: 'down' },
  { pair: 'GBP/ZAR', rate: 23.15, change: 0.05, changePercent: 0.22, close: 23.10, weeklyHigh: 23.45, weeklyLow: 22.89, trend: 'stable' },
  { pair: 'EUR/USD', rate: 1.08, change: 0.002, changePercent: 0.19, close: 1.078, weeklyHigh: 1.09, weeklyLow: 1.07, trend: 'up' },
  { pair: 'GBP/USD', rate: 1.26, change: -0.003, changePercent: -0.24, close: 1.263, weeklyHigh: 1.27, weeklyLow: 1.25, trend: 'down' },
  { pair: 'JPY/ZAR', rate: 0.12, change: 0.001, changePercent: 0.84, close: 0.119, weeklyHigh: 0.125, weeklyLow: 0.115, trend: 'up' },
  { pair: 'AUD/ZAR', rate: 12.15, change: -0.15, changePercent: -1.22, close: 12.30, weeklyHigh: 12.45, weeklyLow: 12.00, trend: 'down' },
];

export const mockNews: NewsItem[] = [
  {
    id: '1',
    headline: 'Tech Sector Sees Strongest Quarter in Five Years',
    excerpt: 'Major technology companies reported earnings that exceeded analyst expectations, driven by AI investments and cloud computing growth.',
    source: 'Financial Times',
    publishedAt: new Date().toISOString(),
    category: 'Business',
  },
  {
    id: '2',
    headline: 'Central Bank Holds Interest Rates Steady',
    excerpt: 'The Reserve Bank announced its decision to maintain current interest rates, citing stable inflation and moderate economic growth.',
    source: 'Reuters',
    publishedAt: new Date(Date.now() - 3600000).toISOString(),
    category: 'Economy',
  },
  {
    id: '3',
    headline: 'Renewable Energy Investment Hits Record High',
    excerpt: 'Global investment in renewable energy sources reached unprecedented levels this year as countries accelerate their clean energy transitions.',
    source: 'Bloomberg',
    publishedAt: new Date(Date.now() - 7200000).toISOString(),
    category: 'Energy',
  },
  {
    id: '4',
    headline: 'Local Sports Team Wins Championship',
    excerpt: 'In a thrilling final match, the home team secured their first championship title in over a decade, sparking celebrations citywide.',
    source: 'Sports Daily',
    publishedAt: new Date(Date.now() - 10800000).toISOString(),
    category: 'Sports',
  },
  {
    id: '5',
    headline: 'New Infrastructure Project Approved',
    excerpt: 'The city council has approved a major infrastructure development that promises to improve transportation and create thousands of jobs.',
    source: 'Local News',
    publishedAt: new Date(Date.now() - 14400000).toISOString(),
    category: 'Local',
  },
];

export const mockVideo: VideoContent = {
  id: '1',
  title: 'Company Town Hall - January 2025',
  embedUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
  platform: 'youtube',
  isLive: false,
  duration: '45:30',
};

export const backgroundImages = [
  '/backgrounds/nature-1.jpg',
  '/backgrounds/nature-2.jpg',
  '/backgrounds/nature-3.jpg',
];

// Pinned items that appear as badges in headers
export const mockPinnedItems: PinnedItem[] = [
  { type: 'stock', symbol: 'AAPL', value: 178.52, change: 2.34, changePercent: 1.33 },
  { type: 'forex', symbol: 'USD/ZAR', value: 18.45, change: 0.12, changePercent: 0.65 },
  { type: 'stock', symbol: 'NPN', value: 3245.00, change: 45.00, changePercent: 1.41 },
];
