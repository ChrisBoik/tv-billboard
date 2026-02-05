import { NextResponse } from "next/server";
import { fetchStocks } from "@/lib/api";

// GET /api/stocks
// Returns current stock data. Replace fetchStocks() internals with real API calls.
export async function GET() {
  const stocks = await fetchStocks();
  return NextResponse.json(stocks);
}
