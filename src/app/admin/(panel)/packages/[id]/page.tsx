import Link from "next/link";
import { notFound } from "next/navigation";
import { eq } from "drizzle-orm";
import { db, packages } from "@/db";
import { formatDate, formatDateTime } from "@/lib/format";
import type { Status } from "@/lib/status";
import StatusBadge from "@/components/StatusBadge";
import Timeline from "@/components/Timeline";
import UpdateStatusForm from "@/components/UpdateStatusForm";
import PackageActions from "@/components/PackageActions";

export default async function PackageDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!/^[0-9a-f-]{36}$/i.test(id)) notFound();
  const pkg = await db.query.packages.findFirst({
    where: eq(packages.id, id),
    with: { events: { orderBy: (e, { desc }) => [desc(e.createdAt)] } },
  });
  if (!pkg) notFound();

  return (
    <div className="space-y-6">
      <Link href="/admin" className="text-sm text-brand-600 hover:underline">← All packages</Link>

      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-mono text-2xl font-bold">{pkg.trackingNumber}</h1>
          <p className="text-sm text-slate-500">Created {formatDateTime(pkg.createdAt)}</p>
        </div>
        <div className="flex items-center gap-3">
          <StatusBadge status={pkg.status as Status} />
          <PackageActions id={pkg.id} trackingNumber={pkg.trackingNumber} />
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <div className="card p-6">
            <h2 className="mb-4 font-semibold">Update status</h2>
            <UpdateStatusForm
              id={pkg.id}
              current={pkg.status as Status}
              estimatedDelivery={pkg.estimatedDelivery?.toISOString().slice(0, 10) ?? ""}
            />
          </div>
          <div className="card p-6">
            <h2 className="mb-5 font-semibold">History</h2>
            <Timeline events={pkg.events} />
          </div>
        </div>

        <div className="card h-fit space-y-5 p-6 text-sm">
          <Section title="Sender">
            <p className="font-medium">{pkg.senderName}</p>
            {pkg.senderPhone && <p className="text-slate-600">{pkg.senderPhone}</p>}
          </Section>
          <Section title="Receiver">
            <p className="font-medium">{pkg.receiverName}</p>
            {pkg.receiverPhone && <p className="text-slate-600">{pkg.receiverPhone}</p>}
            {pkg.receiverAddress && <p className="text-slate-600">{pkg.receiverAddress}</p>}
          </Section>
          <Section title="Shipment">
            <p>{pkg.origin} → {pkg.destination}</p>
            {pkg.weightKg != null && <p className="text-slate-600">{pkg.weightKg} kg</p>}
            {pkg.description && <p className="text-slate-600">{pkg.description}</p>}
            <p className="text-slate-600">
              Est. delivery: {pkg.estimatedDelivery ? formatDate(pkg.estimatedDelivery) : "—"}
            </p>
          </Section>
        </div>
      </div>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="mb-1 text-xs font-semibold uppercase tracking-wide text-slate-500">{title}</h3>
      {children}
    </div>
  );
}
