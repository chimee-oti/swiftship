import { eq } from "drizzle-orm";
import { db, packages } from "@/db";
import { normalizeTrackingNumber, TRACKING_REGEX } from "./tracking";

/**
 * Public view of a package. Anyone with the tracking number can see this, so it
 * leaves out phone numbers and the delivery address, and shortens the receiver's surname.
 */
export async function getPublicTracking(raw: string) {
  const trackingNumber = normalizeTrackingNumber(raw);
  if (!TRACKING_REGEX.test(trackingNumber)) return null;

  const pkg = await db.query.packages.findFirst({
    where: eq(packages.trackingNumber, trackingNumber),
    columns: {
      trackingNumber: true,
      status: true,
      origin: true,
      destination: true,
      receiverName: true,
      senderName: true,
      weightKg: true,
      description: true,
      estimatedDelivery: true,
      createdAt: true,
      updatedAt: true,
    },
    with: {
      events: {
        orderBy: (e, { desc }) => [desc(e.createdAt)],
        columns: { id: true, status: true, location: true, note: true, createdAt: true },
      },
    },
  });
  if (!pkg) return null;

  return { ...pkg, receiverName: maskName(pkg.receiverName) };
}

// "Maria Hernandez" -> "Maria H."
function maskName(name: string) {
  const [first, ...rest] = name.trim().split(/\s+/);
  const last = rest.at(-1);
  return last ? `${first} ${last[0]}.` : first;
}
