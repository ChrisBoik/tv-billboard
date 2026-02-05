import { NextResponse } from "next/server";
import { fetchNews } from "@/lib/api";

// GET /api/news
// Returns latest news headlines. Replace fetchNews() internals with real API calls.
export async function GET() {
  const news = await fetchNews();
  return NextResponse.json(news);
}
