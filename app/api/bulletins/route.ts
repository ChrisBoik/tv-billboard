import { NextResponse } from "next/server";
import { fetchBulletins } from "@/lib/api";

// GET /api/bulletins
// Returns company bulletins from internal CMS.
export async function GET() {
  const bulletins = await fetchBulletins();
  return NextResponse.json(bulletins);
}
