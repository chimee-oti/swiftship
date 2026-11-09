import { STATUS_LABEL, type Status } from "@/lib/status";
import { formatDateTime } from "@/lib/format";

type Event = { id: string; status: Status; location: string | null; note: string | null; createdAt: Date | string };

export default function Timeline({ events }: { events: Event[] }) {
  if (events.length === 0) return <p className="text-sm text-slate-500">No updates yet.</p>;
  return (
    <ol className="relative ml-2 border-l-2 border-slate-200">
      {events.map((ev, i) => (
        <li key={ev.id} className="mb-6 ml-6 last:mb-0">
          <span
            className={`absolute -left-[9px] mt-1 h-4 w-4 rounded-full border-2 border-white ${
              i === 0 ? "bg-brand-500 ring-4 ring-brand-100" : "bg-slate-300"
            }`}
          />
          <p className={`font-semibold ${i === 0 ? "text-slate-900" : "text-slate-700"}`}>{STATUS_LABEL[ev.status]}</p>
          <p className="text-sm text-slate-500">
            {formatDateTime(ev.createdAt)}
            {ev.location && <> · {ev.location}</>}
          </p>
          {ev.note && <p className="mt-1 text-sm text-slate-600">{ev.note}</p>}
        </li>
      ))}
    </ol>
  );
}
