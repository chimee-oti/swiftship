import type { Metadata } from "next";
import Link from "next/link";
import { getPublicTracking } from "@/lib/public-tracking";
import { PROGRESS_STEPS, STATUS_LABEL, progressIndex, type Status } from "@/lib/status";
import { formatDate, formatDateTime } from "@/lib/format";
import Barcode from "@/components/site/Barcode";
import TrackForm from "@/components/TrackForm";
import ShareTracking from "@/components/site/ShareTracking";
import { site } from "@/lib/site";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Tracking", robots: { index: false } };

export default async function TrackPage({ params }: { params: Promise<{ code: string }> }) {
  const { code } = await params;
  const decoded = decodeURIComponent(code);
  const data = await getPublicTracking(decoded);

  return (
    <div className="container-site py-10 sm:py-14">
      <div className="mx-auto max-w-3xl">
        <div className="mb-10">
          <TrackForm initial={decoded} compact />
        </div>

        {!data ? (
          <div className="rounded-lg border-[3px] border-ink bg-white p-8 sm:p-10">
            <h1 className="semiwide text-2xl font-extrabold">No parcel with that number</h1>
            <p className="mt-3 max-w-prose text-[17px] leading-relaxed text-ink-soft">
              Check it against your receipt or the message we sent you. Tracking numbers start with <strong className="text-ink">SS-</strong>{" "}
              followed by 10 letters and numbers. Still stuck? WhatsApp us on{" "}
              <a className="link" href={site.phoneHref}>{site.phone}</a>.
            </p>
          </div>
        ) : (
          <article className="overflow-hidden rounded-lg border-[3px] border-ink bg-white shadow-[8px_10px_0_0_theme(colors.ink.DEFAULT)]">
            {/* Status header */}
            <header className={`px-6 py-6 sm:px-8 ${data.status === "DELIVERED" ? "bg-go text-white" : "bg-signal text-ink"}`}>
              <p className="text-sm font-semibold opacity-80">Status</p>
              <h1 className="wide mt-1 text-3xl font-extrabold sm:text-4xl">{STATUS_LABEL[data.status as Status]}</h1>
              {data.events[0]?.location && (
                <p className="mt-1 text-[16px] font-medium opacity-90">
                  Last seen at {data.events[0].location}, {formatDateTime(data.events[0].createdAt)}
                </p>
              )}
            </header>

            <div className="px-6 py-6 sm:px-8">
              <Progress status={data.status as Status} />
            </div>

            {/* Waybill details */}
            <dl className="grid grid-cols-2 border-y-2 border-dashed border-line sm:grid-cols-4">
              <Cell i={0} label="Tracking number" value={data.trackingNumber} mono />
              <Cell i={1} label="From" value={data.origin} />
              <Cell i={2} label="To" value={data.destination} />
              <Cell
                i={3}
                label={data.status === "DELIVERED" ? "Delivered" : "Expected"}
                value={
                  data.status === "DELIVERED"
                    ? formatDate(data.events[0]?.createdAt ?? data.updatedAt)
                    : data.estimatedDelivery
                      ? formatDate(data.estimatedDelivery)
                      : "To be confirmed"
                }
              />
            </dl>

            {/* Shipment details */}
            <dl className="grid gap-x-6 gap-y-4 border-b-2 border-dashed border-line px-6 py-5 sm:grid-cols-3 sm:px-8">
              <Detail label="Sender" value={data.senderName} />
              <Detail label="Receiver" value={data.receiverName} />
              <Detail label="Weight" value={data.weightKg != null ? `${data.weightKg} kg` : "Not given"} />
              {data.description && (
                <div className="sm:col-span-3">
                  <dt className="text-xs font-semibold text-ink-mute">Description</dt>
                  <dd className="mt-1 whitespace-pre-line text-[16px] text-ink">{data.description}</dd>
                </div>
              )}
            </dl>

            {/* History */}
            <section className="px-6 py-8 sm:px-8" aria-labelledby="history">
              <h2 id="history" className="semiwide text-xl font-extrabold">History</h2>
              <ol className="mt-6">
                {data.events.map((ev, i) => (
                  <li key={ev.id} className="relative grid grid-cols-[20px_1fr] gap-4 pb-7 last:pb-0">
                    {i < data.events.length - 1 && (
                      <span aria-hidden className="absolute left-[9px] top-5 h-full w-[2px] bg-line" />
                    )}
                    <span
                      aria-hidden
                      className={`relative z-10 mt-1 block h-5 w-5 rounded-full border-[3px] ${
                        i === 0 ? "border-ink bg-signal" : "border-line bg-white"
                      }`}
                    />
                    <div>
                      <p className={`text-[17px] font-bold ${i === 0 ? "text-ink" : "text-ink-soft"}`}>
                        {STATUS_LABEL[ev.status as Status]}
                        {ev.location && <span className="font-medium text-ink-soft">, {ev.location}</span>}
                      </p>
                      <p className="tnum text-sm text-ink-mute">{formatDateTime(ev.createdAt)}</p>
                      {ev.note && <p className="mt-1 text-[15px] text-ink-soft">{ev.note}</p>}
                    </div>
                  </li>
                ))}
              </ol>
            </section>

            <footer className="flex flex-wrap items-center justify-between gap-4 border-t-2 border-dashed border-line px-6 py-4 sm:px-8">
              <div className="flex items-center gap-4">
                <Barcode value={data.trackingNumber} className="h-8 w-36 text-ink" />
                <p className="text-sm text-ink-mute">Updated {formatDateTime(data.updatedAt)}</p>
              </div>
              <ShareTracking trackingNumber={data.trackingNumber} />
            </footer>
          </article>
        )}

        <p className="mt-10 text-center text-[15px] text-ink-soft">
          Questions about this delivery? <Link href="/contact" className="link">Contact us</Link> with your tracking number.
        </p>
      </div>
    </div>
  );
}

// Dashed dividers between cells: 2x2 on mobile, 1x4 from sm up
const CELL_BORDERS = [
  "border-r-2 border-b-2 sm:border-b-0",
  "border-b-2 sm:border-b-0 sm:border-r-2",
  "border-r-2",
  "",
];

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-xs font-semibold text-ink-mute">{label}</dt>
      <dd className="semiwide mt-1 font-bold">{value}</dd>
    </div>
  );
}

function Cell({ i, label, value, mono }: { i: number; label: string; value: string; mono?: boolean }) {
  return (
    <div className={`border-dashed border-line px-4 py-4 sm:px-5 ${CELL_BORDERS[i]}`}>
      <dt className="text-xs font-semibold text-ink-mute">{label}</dt>
      <dd className={`mt-1 font-bold ${mono ? "tnum whitespace-nowrap text-[15px] sm:text-base sm:tracking-[0.04em]" : "semiwide"}`}>{value}</dd>
    </div>
  );
}

function Progress({ status }: { status: Status }) {
  const idx = progressIndex(status);
  if (idx < 0) {
    return (
      <p className="rounded-md border-2 border-orange-300 bg-orange-50 p-4 text-[16px] text-orange-900">
        This parcel is <strong>{STATUS_LABEL[status].toLowerCase()}</strong>. The history below has the latest details,
        or call us for help.
      </p>
    );
  }
  return (
    <ol className="grid grid-cols-5 gap-1.5" aria-label="Delivery progress">
      {PROGRESS_STEPS.map((s, i) => (
        <li key={s} aria-current={i === idx ? "step" : undefined}>
          <span
            aria-hidden
            className={`block h-2.5 ${i === 0 ? "rounded-l-full" : ""} ${i === PROGRESS_STEPS.length - 1 ? "rounded-r-full" : ""} ${
              i <= idx ? "bg-ink" : "bg-line"
            }`}
          />
          <span className={`mt-2 hidden text-[13px] sm:block ${i <= idx ? "font-bold text-ink" : "text-ink-mute"}`}>
            {STATUS_LABEL[s]}
          </span>
          <span className="sr-only">{i <= idx ? "done" : "not yet"}</span>
        </li>
      ))}
    </ol>
  );
}
