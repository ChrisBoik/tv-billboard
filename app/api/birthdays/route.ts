import { NextResponse } from "next/server";
import { fetchBirthdays } from "@/lib/api";

// GET /api/birthdays
// Returns employee birthday data from internal HR system.
export async function GET() {
  const birthdays = await fetchBirthdays();
  return NextResponse.json(birthdays);
}
