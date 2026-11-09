import Link from "next/link";
import { listPackages, statusCounts } from "@/lib/package-queries";
import { STATUSES, STATUS_LABEL, type Status } from "@/lib/status";
import { formatDate } from "@/lib/format";
import StatusBadge from "@/components/StatusBadge";

export default async function AdminDashboard({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; status?: string; page?: string }>;
}) {
  const sp = await searchParams;
  const [{ items, total, page, pages, q, status }, counts] = await Promise.all([
    listPackages({ q: sp.q, status: sp.status, page: Number(sp.page) }),
    statusCounts(),
  ]);
  const countOf = (s: Status) => counts.find((c) => c.status === s)?.n ?? 0;
  const all = counts.reduce((n, c) => n + c.n, 0);

  const pageLink = (p: number) => {
    const u = new URLSearchParams();
    if (q) u.set("q", q);
    if (status) u.set("status", status);
    if (p > 1) u.set("page", String(p));
    const s = u.toString();
    return s ? `/admin?${s}` : "/admin";
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl font-bold">Packages</h1>
        <Link href="/admin/packages/new" className="btn-primary">+ New package</Link>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <Stat label="Total" value={all} />
        <Stat label="In transit" value={countOf("IN_TRANSIT") + countOf("AT_HUB") + countOf("PICKED_UP")} />
        <Stat label="Out for delivery" value={countOf("OUT_FOR_DELIVERY")} />
        <Stat label="Delivered" value={countOf("DELIVERED")} />
      </div>

      <form className="card flex flex-col gap-3 p-4 sm:flex-row" action="/admin">
        <input name="q" defaultValue={q} placeholder="Search tracking no., sender, receiver, city…" className="input" />
        <select name="status" defaultValue={status ?? ""} className="input sm:w-56">
          <option value="">All statuses</option>
          {STATUSES.map((s) => (
            <option key={s} value={s}>{STATUS_LABEL[s]}</option>
          ))}
        </select>
        <button className="btn-ghost" type="submit">Filter</button>
      </form>

      <div className="card overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
            <tr>
              <th className="px-4 py-3">Tracking no.</th>
              <th className="px-4 py-3">Receiver</th>
              <th className="px-4 py-3">Route</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Created</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {items.length === 0 && (
              <tr>
                <td colSpan={5} className="px-4 py-10 text-center text-slate-500">No packages found.</td>
              </tr>
            )}
            {items.map((p) => (
              <tr key={p.id} className="hover:bg-slate-50">
                <td className="px-4 py-3">
                  <Link href={`/admin/packages/${p.id}`} className="font-mono font-semibold text-brand-600 hover:underline">
                    {p.trackingNumber}
                  </Link>
                </td>
                <td className="px-4 py-3">{p.receiverName}</td>
                <td className="px-4 py-3 text-slate-600">{p.origin} → {p.destination}</td>
                <td className="px-4 py-3"><StatusBadge status={p.status as Status} /></td>
                <td className="px-4 py-3 text-slate-500">{formatDate(p.createdAt)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {pages > 1 && (
        <div className="flex items-center justify-between text-sm">
          <span className="text-slate-500">Page {page} of {pages} · {total} packages</span>
          <div className="flex gap-2">
            {page > 1 && <Link className="btn-ghost" href={pageLink(page - 1)}>Previous</Link>}
            {page < pages && <Link className="btn-ghost" href={pageLink(page + 1)}>Next</Link>}
          </div>
        </div>
      )}
    </div>
  );
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div className="card p-4">
      <p className="text-xs uppercase tracking-wide text-slate-500">{label}</p>
      <p className="mt-1 text-2xl font-bold">{value}</p>
    </div>
  );
}
