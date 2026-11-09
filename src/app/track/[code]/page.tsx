import { getPublicTracking } from "@/lib/public-tracking";
import { PROGRESS_STEPS, STATUS_LABEL, progressIndex, type Status } from "@/lib/status";
import { formatDate, formatDateTime } from "@/lib/format";
import StatusBadge from "@/components/StatusBadge";
import Timeline from "@/components/Timeline";
import TrackForm from "@/components/TrackForm";

export const dynamic = "force-dynamic";

export default async function TrackPage({ params }: { params: Promise<{ code: string }> }) {
  const { code } = await params;
  const decoded = decodeURIComponent(code);
  const data = await getPublicTracking(decoded);

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <div className="mb-8">
        <TrackForm initial={decoded} compact />
      </div>

      {!data ? (
        <div className="card p-10 text-center">
          <h1 className="text-xl font-semibold">We couldn&apos;t find that package</h1>
          <p className="mt-2 text-sm text-slate-600">
            Check the tracking number and try again. It looks like <span className="font-mono">SS-XXXXXXXXXX</span>.
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="card p-6">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-wide text-slate-500">Tracking number</p>
                <p className="font-mono text-lg font-semibold">{data.trackingNumber}</p>
              </div>
              <StatusBadge status={data.status as Status} />
            </div>

            <Progress status={data.status as Status} />

            <dl className="mt-6 grid gap-4 text-sm sm:grid-cols-4">
              <Info label="From" value={data.origin} />
              <Info label="To" value={data.destination} />
              <Info label="Recipient" value={data.receiverName} />
              <Info
                label={data.status === "DELIVERED" ? "Delivered" : "Est. delivery"}
                value={
                  data.status === "DELIVERED"
                    ? formatDate(data.events[0]?.createdAt ?? data.updatedAt)
                    : data.estimatedDelivery
                      ? formatDate(data.estimatedDelivery)
                      : "—"
                }
              />
            </dl>
          </div>

          <div className="card p-6">
            <h2 className="mb-5 font-semibold">Shipment history</h2>
            <Timeline events={data.events} />
          </div>

          <p className="text-center text-xs text-slate-400">Last updated {formatDateTime(data.updatedAt)}</p>
        </div>
      )}
    </div>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-xs uppercase tracking-wide text-slate-500">{label}</dt>
      <dd className="mt-0.5 font-medium">{value}</dd>
    </div>
  );
}

function Progress({ status }: { status: Status }) {
  const idx = progressIndex(status);
  if (idx < 0) {
    return (
      <p className="mt-6 rounded-lg bg-orange-50 p-3 text-sm text-orange-800">
        This shipment is currently <strong>{STATUS_LABEL[status].toLowerCase()}</strong>. See the history below for
        details.
      </p>
    );
  }
  return (
    <div className="mt-6">
      <div className="flex">
        {PROGRESS_STEPS.map((s, i) => (
          <div key={s} className="flex-1">
            <div className={`h-2 ${i === 0 ? "rounded-l-full" : ""} ${i === PROGRESS_STEPS.length - 1 ? "rounded-r-full" : ""} ${i <= idx ? "bg-brand-500" : "bg-slate-200"}`} />
            <p className={`mt-2 hidden text-xs sm:block ${i <= idx ? "font-medium text-slate-800" : "text-slate-400"}`}>
              {STATUS_LABEL[s]}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
