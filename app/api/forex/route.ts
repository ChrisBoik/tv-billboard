import { NextResponse } from "next/server";
import { fetchForex } from "@/lib/api";

// GET /api/forex
// Returns current forex rates. Replace fetchForex() internals with real API calls.
export async function GET() {
  const forex = await fetchForex();
  return NextResponse.json(forex);
}
