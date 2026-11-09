import { NextResponse } from "next/server";
import { db, inquiries } from "@/db";
import { inquirySchema } from "@/lib/validation";
import { rateLimit, clientIp } from "@/lib/rate-limit";
import { sameOrigin } from "@/lib/auth";

// POST /api/inquiries — public quote and contact forms
export async function POST(req: Request) {
  if (!sameOrigin(req)) return NextResponse.json({ error: "Bad origin" }, { status: 403 });

  const limit = rateLimit(`inquiry:${clientIp(req)}`, 5, 10 * 60 * 1000);
  if (!limit.ok) {
    return NextResponse.json(
      { error: "Too many requests. Try again in a few minutes, or call us." },
      { status: 429 },
    );
  }

  const body = await req.json().catch(() => null);
  // Honeypot filled in = bot. Pretend it worked so it doesn't retry.
  if (body && typeof body.website === "string" && body.website.length > 0) {
    return NextResponse.json({ ok: true });
  }

  const parsed = inquirySchema.safeParse(body);
  if (!parsed.success) {
    const fields: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "form");
      fields[key] ??= issue.message;
    }
    return NextResponse.json({ error: "Check the highlighted fields", fields }, { status: 400 });
  }

  const { website: _hp, ...data } = parsed.data;
  await db.insert(inquiries).values(data);
  return NextResponse.json({ ok: true }, { status: 201 });
}
