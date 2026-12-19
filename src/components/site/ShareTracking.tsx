"use client";

import { useEffect, useState } from "react";

export default function ShareTracking({ trackingNumber }: { trackingNumber: string }) {
  const [copied, setCopied] = useState(false);
  const [canShare, setCanShare] = useState(false);

  useEffect(() => setCanShare(typeof navigator !== "undefined" && "share" in navigator), []);

  const url = () => `${window.location.origin}/track/${trackingNumber}`;

  async function copy() {
    try {
      await navigator.clipboard.writeText(url());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt("Copy this tracking link:", url());
    }
  }

  async function share() {
    try {
      await navigator.share({ title: `Tracking ${trackingNumber}`, url: url() });
    } catch {
      /* user closed the share sheet */
    }
  }

  return (
    <div className="flex flex-wrap gap-2 print:hidden">
      {canShare && (
        <button type="button" onClick={share} className="btn-dark px-4 py-2 text-sm">
          Share
        </button>
      )}
      <button type="button" onClick={copy} className="btn-line px-4 py-[6px] text-sm" aria-live="polite">
        {copied ? "Link copied" : "Copy link"}
      </button>
    </div>
  );
}
