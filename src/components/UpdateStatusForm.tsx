"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { STATUSES, STATUS_LABEL, type Status } from "@/lib/status";

export default function UpdateStatusForm({
  id,
  current,
  estimatedDelivery,
}: {
  id: string;
  current: Status;
  estimatedDelivery: string;
}) {
  const router = useRouter();
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formEl = e.currentTarget;
    setMsg(null);
    setLoading(true);
    const f = new FormData(formEl);
    const eta = f.get("estimatedDelivery") as string;
    const res = await fetch(`/api/admin/packages/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        status: f.get("status"),
        location: f.get("location") || undefined,
        note: f.get("note") || undefined,
        estimatedDelivery: eta ? eta : null,
      }),
    });
    setLoading(false);
    if (res.ok) {
      setMsg({ ok: true, text: "Status updated." });
      (formEl.elements.namedItem("location") as HTMLInputElement).value = "";
      (formEl.elements.namedItem("note") as HTMLTextAreaElement).value = "";
      router.refresh();
    } else {
      const body = await res.json().catch(() => ({}));
      setMsg({ ok: false, text: body.error ?? "Update failed" });
    }
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4 sm:grid-cols-2">
      <div>
        <label className="label" htmlFor="status">New status</label>
        <select id="status" name="status" defaultValue={current} className="input">
          {STATUSES.map((s) => (
            <option key={s} value={s}>{STATUS_LABEL[s]}</option>
          ))}
        </select>
      </div>
      <div>
        <label className="label" htmlFor="location">Current location</label>
        <input id="location" name="location" maxLength={120} placeholder="e.g. Ikeja sorting hub" className="input" />
      </div>
      <div className="sm:col-span-2">
        <label className="label" htmlFor="note">Note (shown to customer)</label>
        <textarea id="note" name="note" rows={2} maxLength={500} className="input" placeholder="Optional" />
      </div>
      <div>
        <label className="label" htmlFor="estimatedDelivery">Estimated delivery</label>
        <input id="estimatedDelivery" name="estimatedDelivery" type="date" defaultValue={estimatedDelivery} className="input" />
      </div>
      <div className="flex items-end justify-end gap-3 sm:col-span-1">
        {msg && <span className={`text-sm ${msg.ok ? "text-emerald-600" : "text-red-600"}`}>{msg.text}</span>}
        <button type="submit" disabled={loading} className="btn-primary">
          {loading ? "Saving…" : "Save update"}
        </button>
      </div>
    </form>
  );
}
