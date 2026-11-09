import { and, count, desc, eq, ilike, or, type SQL } from "drizzle-orm";
import { db, packages } from "@/db";
import { STATUSES, type Status } from "./status";

export const PAGE_SIZE = 20;

/** Shared list/search used by the admin dashboard and GET /api/admin/packages. */
export async function listPackages(params: { q?: string | null; status?: string | null; page?: number }) {
  const q = (params.q ?? "").trim().slice(0, 100);
  const status = STATUSES.includes(params.status as Status) ? (params.status as Status) : undefined;
  const page = Math.max(1, Number(params.page) || 1);

  const filters: SQL[] = [];
  if (status) filters.push(eq(packages.status, status));
  if (q) {
    // Escape LIKE wildcards so user input is matched literally.
    const pattern = `%${q.replace(/[\\%_]/g, "\\$&")}%`;
    filters.push(
      or(
        ilike(packages.trackingNumber, pattern),
        ilike(packages.senderName, pattern),
        ilike(packages.receiverName, pattern),
        ilike(packages.destination, pattern),
      )!,
    );
  }
  const where = filters.length ? and(...filters) : undefined;

  const [items, [{ total }]] = await Promise.all([
    db.select().from(packages).where(where).orderBy(desc(packages.createdAt)).limit(PAGE_SIZE).offset((page - 1) * PAGE_SIZE),
    db.select({ total: count() }).from(packages).where(where),
  ]);

  return { items, total, page, pages: Math.max(1, Math.ceil(total / PAGE_SIZE)), q, status };
}

export async function statusCounts() {
  return db.select({ status: packages.status, n: count() }).from(packages).groupBy(packages.status);
}
