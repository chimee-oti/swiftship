import { NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { db, packages, packageEvents } from "@/db";
import { getAdmin, unauthorized, sameOrigin } from "@/lib/auth";
import { updatePackageSchema } from "@/lib/validation";

type Ctx = { params: Promise<{ id: string }> };
const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const notFound = () => NextResponse.json({ error: "Not found" }, { status: 404 });

// GET /api/admin/packages/:id (full details incl. private fields)
export async function GET(_req: Request, { params }: Ctx) {
  if (!(await getAdmin())) return unauthorized();
  const { id } = await params;
  if (!UUID_RE.test(id)) return notFound();
  const pkg = await db.query.packages.findFirst({
    where: eq(packages.id, id),
    with: { events: { orderBy: (e, { desc }) => [desc(e.createdAt)] } },
  });
  return pkg ? NextResponse.json(pkg) : notFound();
}

// PATCH /api/admin/packages/:id (set new status and log a tracking event)
export async function PATCH(req: Request, { params }: Ctx) {
  if (!sameOrigin(req)) return NextResponse.json({ error: "Bad origin" }, { status: 403 });
  if (!(await getAdmin())) return unauthorized();
  const { id } = await params;
  if (!UUID_RE.test(id)) return notFound();

  const parsed = updatePackageSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid input", fields: parsed.error.flatten().fieldErrors },
      { status: 400 },
    );
  }
  const { status, location, note, estimatedDelivery } = parsed.data;

  const updated = await db.transaction(async (tx) => {
    const [pkg] = await tx
      .update(packages)
      .set({ status, ...(estimatedDelivery !== undefined && { estimatedDelivery }) })
      .where(eq(packages.id, id))
      .returning();
    if (!pkg) return null;
    await tx.insert(packageEvents).values({ packageId: id, status, location, note });
    return pkg;
  });
  return updated ? NextResponse.json(updated) : notFound();
}

// DELETE /api/admin/packages/:id
export async function DELETE(req: Request, { params }: Ctx) {
  if (!sameOrigin(req)) return NextResponse.json({ error: "Bad origin" }, { status: 403 });
  if (!(await getAdmin())) return unauthorized();
  const { id } = await params;
  if (!UUID_RE.test(id)) return notFound();
  await db.delete(packages).where(eq(packages.id, id));
  return NextResponse.json({ ok: true });
}
