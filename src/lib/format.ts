// Shipments cross time zones, so every timestamp is shown in UTC and labelled.
const LOCALE = "en-GB";

export function formatDateTime(d: Date | string) {
  const s = new Intl.DateTimeFormat(LOCALE, {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "UTC",
  }).format(new Date(d));
  return `${s} UTC`;
}

export function formatDate(d: Date | string) {
  return new Intl.DateTimeFormat(LOCALE, { dateStyle: "medium", timeZone: "UTC" }).format(new Date(d));
}
