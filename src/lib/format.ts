const TZ = "Africa/Lagos";

export function formatDateTime(d: Date | string) {
  return new Intl.DateTimeFormat("en-NG", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: TZ,
  }).format(new Date(d));
}

export function formatDate(d: Date | string) {
  return new Intl.DateTimeFormat("en-NG", { dateStyle: "medium", timeZone: TZ }).format(new Date(d));
}
