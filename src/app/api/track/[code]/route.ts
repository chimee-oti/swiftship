import { NextResponse } from "next/server";
import { getPublicTracking } from "@/lib/public-tracking";
import { rateLimit, clientIp } from "@/lib/rate-limit";

// GET /api/track/:code — public, returns only non-sensitive fields
export async function GET(req: Request, { params }: { params: Promise<{ code: string }> }) {
  const limit = rateLimit(`track:${clientIp(req)}`, 60, 60 * 1000);
  if (!limit.ok) {
    return NextResponse.json({ error: "Too many requests" }, { status: 429 });
  }
  const { code } = await params;
  const data = await getPublicTracking(code);
  if (!data) return NextResponse.json({ error: "Tracking number not found" }, { status: 404 });
  return NextResponse.json(data);
}
