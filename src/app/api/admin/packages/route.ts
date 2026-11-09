import { NextResponse } from "next/server";
import { db, packages, packageEvents } from "@/db";
import { getAdmin, unauthorized, sameOrigin } from "@/lib/auth";
import { createPackageSchema } from "@/lib/validation";
import { generateTrackingNumber } from "@/lib/tracking";
import { listPackages } from "@/lib/package-queries";

// GET /api/admin/packages?q=&status=&page=
export async function GET(req: Request) {
  if (!(await getAdmin())) return unauthorized();
  const sp = new URL(req.url).searchParams;
  const { items, total, page, pages } = await listPackages({
    q: sp.get("q"),
    status: sp.get("status"),
    page: Number(sp.get("page")),
  });
  return NextResponse.json({ items, total, page, pages });
}

// POST /api/admin/packages
export async function POST(req: Request) {
  if (!sameOrigin(req)) return NextResponse.json({ error: "Bad origin" }, { status: 403 });
  if (!(await getAdmin())) return unauthorized();

  const parsed = createPackageSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid input", fields: parsed.error.flatten().fieldErrors },
      { status: 400 },
    );
  }

  // Retry on the (very unlikely) chance of a tracking number collision.
  for (let attempt = 0; attempt < 5; attempt++) {
    try {
      const pkg = await db.transaction(async (tx) => {
        const [created] = await tx
          .insert(packages)
          .values({ ...parsed.data, trackingNumber: generateTrackingNumber(), status: "CREATED" })
          .returning();
        await tx.insert(packageEvents).values({
          packageId: created.id,
          status: "CREATED",
          location: created.origin,
          note: "Shipment created",
        });
        return created;
      });
      return NextResponse.json(pkg, { status: 201 });
    } catch (e) {
      if (isUniqueViolation(e)) continue;
      throw e;
    }
  }
  return NextResponse.json({ error: "Could not generate tracking number" }, { status: 500 });
}

function isUniqueViolation(e: unknown) {
  const err = e as { code?: string; cause?: { code?: string } };
  return err?.code === "23505" || err?.cause?.code === "23505";
}
