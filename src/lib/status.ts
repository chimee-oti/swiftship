// Shared between client and server, so no DB imports here.
export const STATUSES = [
  "CREATED",
  "PICKED_UP",
  "IN_TRANSIT",
  "AT_HUB",
  "OUT_FOR_DELIVERY",
  "DELIVERED",
  "ON_HOLD",
  "RETURNED",
  "CANCELLED",
] as const;

export type Status = (typeof STATUSES)[number];

export const STATUS_LABEL: Record<Status, string> = {
  CREATED: "Label created",
  PICKED_UP: "Picked up",
  IN_TRANSIT: "In transit",
  AT_HUB: "At sorting hub",
  OUT_FOR_DELIVERY: "Out for delivery",
  DELIVERED: "Delivered",
  ON_HOLD: "On hold",
  RETURNED: "Returned to sender",
  CANCELLED: "Cancelled",
};

export const STATUS_COLOR: Record<Status, string> = {
  CREATED: "bg-slate-100 text-slate-700",
  PICKED_UP: "bg-sky-100 text-sky-800",
  IN_TRANSIT: "bg-blue-100 text-blue-800",
  AT_HUB: "bg-indigo-100 text-indigo-800",
  OUT_FOR_DELIVERY: "bg-amber-100 text-amber-800",
  DELIVERED: "bg-emerald-100 text-emerald-800",
  ON_HOLD: "bg-orange-100 text-orange-800",
  RETURNED: "bg-rose-100 text-rose-800",
  CANCELLED: "bg-red-100 text-red-800",
};

// Progress steps shown on the public tracking page.
export const PROGRESS_STEPS: Status[] = [
  "CREATED",
  "PICKED_UP",
  "IN_TRANSIT",
  "OUT_FOR_DELIVERY",
  "DELIVERED",
];

export function progressIndex(s: Status): number {
  if (s === "AT_HUB") return 2;
  return PROGRESS_STEPS.indexOf(s);
}
