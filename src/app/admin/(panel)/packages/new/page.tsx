"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function NewPackagePage() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setLoading(true);
    const data = Object.fromEntries(
      [...new FormData(e.currentTarget).entries()].filter(([, v]) => v !== ""),
    );
    const res = await fetch("/api/admin/packages", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    setLoading(false);
    if (res.ok) {
      const pkg = await res.json();
      router.push(`/admin/packages/${pkg.id}`);
      router.refresh();
    } else {
      const body = await res.json().catch(() => ({}));
      const fields = body.fields ? Object.keys(body.fields).join(", ") : "";
      setError(fields ? `Please check: ${fields}` : body.error ?? "Something went wrong");
    }
  }

  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="mb-6 text-2xl font-bold">New package</h1>
      <form onSubmit={onSubmit} className="card space-y-6 p-6">
        <fieldset className="grid gap-4 sm:grid-cols-2">
          <legend className="mb-2 text-sm font-semibold text-slate-500">Sender</legend>
          <Field name="senderName" label="Sender name" required />
          <Field name="senderPhone" label="Sender phone" type="tel" />
        </fieldset>

        <fieldset className="grid gap-4 sm:grid-cols-2">
          <legend className="mb-2 text-sm font-semibold text-slate-500">Receiver</legend>
          <Field name="receiverName" label="Receiver name" required />
          <Field name="receiverPhone" label="Receiver phone" type="tel" />
          <div className="sm:col-span-2">
            <Field name="receiverAddress" label="Delivery address" />
          </div>
        </fieldset>

        <fieldset className="grid gap-4 sm:grid-cols-2">
          <legend className="mb-2 text-sm font-semibold text-slate-500">Shipment</legend>
          <Field name="origin" label="Origin city" required placeholder="London" />
          <Field name="destination" label="Destination city" required placeholder="New York" />
          <Field name="weightKg" label="Weight (kg)" type="number" step="0.01" min="0" />
          <Field name="estimatedDelivery" label="Estimated delivery" type="date" />
          <div className="sm:col-span-2">
            <label className="label" htmlFor="description">Contents / description</label>
            <textarea id="description" name="description" rows={2} maxLength={500} className="input" />
          </div>
        </fieldset>

        {error && <p className="rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</p>}

        <div className="flex justify-end gap-2">
          <button type="button" onClick={() => router.back()} className="btn-ghost">Cancel</button>
          <button type="submit" disabled={loading} className="btn-primary">
            {loading ? "Creating…" : "Create package"}
          </button>
        </div>
      </form>
    </div>
  );
}

function Field({ name, label, ...rest }: { name: string; label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div>
      <label className="label" htmlFor={name}>
        {label}
        {rest.required && <span className="text-red-500"> *</span>}
      </label>
      <input id={name} name={name} className="input" maxLength={rest.type === "number" ? undefined : 300} {...rest} />
    </div>
  );
}
