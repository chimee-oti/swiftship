import { desc, eq } from "drizzle-orm";
import { db, inquiries } from "@/db";
import { formatDateTime } from "@/lib/format";
import InquiryToggle from "@/components/admin/InquiryToggle";

export default async function InquiriesPage({ searchParams }: { searchParams: Promise<{ show?: string }> }) {
  const { show } = await searchParams;
  const showAll = show === "all";
  const rows = await db
    .select()
    .from(inquiries)
    .where(showAll ? undefined : eq(inquiries.handled, false))
    .orderBy(desc(inquiries.createdAt))
    .limit(100);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Inbox</h1>
          <p className="text-sm text-slate-500">Quote requests and messages from the website.</p>
        </div>
        <div className="flex gap-2 text-sm">
          <a href="/admin/inquiries" className={showAll ? "btn-ghost" : "btn-primary"}>Open</a>
          <a href="/admin/inquiries?show=all" className={showAll ? "btn-primary" : "btn-ghost"}>All</a>
        </div>
      </div>

      {rows.length === 0 && (
        <div className="card p-10 text-center text-sm text-slate-500">
          {showAll ? "No messages yet." : "Nothing waiting. New quote requests and messages will show up here."}
        </div>
      )}

      <div className="space-y-3">
        {rows.map((r) => (
          <article key={r.id} className={`card p-5 ${r.handled ? "opacity-60" : ""}`}>
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="font-semibold">
                  {r.name}{" "}
                  <span
                    className={`ml-1 rounded-full px-2 py-0.5 text-xs font-semibold ${
                      r.kind === "QUOTE" ? "bg-amber-100 text-amber-800" : "bg-sky-100 text-sky-800"
                    }`}
                  >
                    {r.kind === "QUOTE" ? "Quote request" : "Message"}
                  </span>
                </p>
                <p className="text-sm text-slate-600">
                  <a className="text-brand-600 hover:underline" href={`mailto:${r.email}`}>{r.email}</a>
                  {r.phone && (
                    <>
                      {", "}
                      <a className="text-brand-600 hover:underline" href={`tel:${r.phone}`}>{r.phone}</a>
                    </>
                  )}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xs text-slate-500">{formatDateTime(r.createdAt)}</span>
                <InquiryToggle id={r.id} handled={r.handled} />
              </div>
            </div>
            {r.kind === "QUOTE" && (
              <dl className="mt-3 grid gap-x-6 gap-y-1 text-sm sm:grid-cols-4">
                <div><dt className="text-slate-500">From</dt><dd className="font-medium">{r.origin}</dd></div>
                <div><dt className="text-slate-500">To</dt><dd className="font-medium">{r.destination}</dd></div>
                <div><dt className="text-slate-500">Weight</dt><dd className="font-medium">{r.weightKg ? `${r.weightKg} kg` : "Not given"}</dd></div>
                <div><dt className="text-slate-500">Service</dt><dd className="font-medium">{r.service ?? "Not sure"}</dd></div>
              </dl>
            )}
            {r.message && <p className="mt-3 whitespace-pre-line text-sm text-slate-700">{r.message}</p>}
          </article>
        ))}
      </div>
    </div>
  );
}
