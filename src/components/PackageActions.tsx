"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function PackageActions({ id, trackingNumber }: { id: string; trackingNumber: string }) {
  const router = useRouter();
  const [copied, setCopied] = useState(false);

  async function copyLink() {
    await navigator.clipboard.writeText(`${window.location.origin}/track/${trackingNumber}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }

  async function remove() {
    if (!confirm(`Delete ${trackingNumber}? This can't be undone.`)) return;
    const res = await fetch(`/api/admin/packages/${id}`, { method: "DELETE" });
    if (res.ok) {
      router.replace("/admin");
      router.refresh();
    }
  }

  return (
    <div className="flex gap-2">
      <button onClick={copyLink} className="btn-ghost">{copied ? "Copied!" : "Copy tracking link"}</button>
      <a href={`/track/${trackingNumber}`} target="_blank" className="btn-ghost">View public page</a>
      <button onClick={remove} className="btn-danger">Delete</button>
    </div>
  );
}
