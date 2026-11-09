"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import Barcode from "./Barcode";

/**
 * The hero tracker, styled as a waybill. The tracking field is the
 * label's own "Tracking no." box, so the main action is the main visual.
 */
export default function ShippingLabel() {
  const router = useRouter();
  const [code, setCode] = useState("");
  const [error, setError] = useState("");

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const clean = code.trim().toUpperCase().replace(/\s+/g, "");
    if (!clean) {
      setError("Enter the tracking number from your receipt or confirmation email.");
      return;
    }
    setError("");
    router.push(`/track/${encodeURIComponent(clean)}`);
  }

  return (
    <form
      id="track"
      onSubmit={submit}
      className="label-drop relative mx-auto w-full max-w-[440px] scroll-mt-24 rounded-lg border-[3px] border-ink bg-white shadow-[10px_12px_0_0_theme(colors.ink.DEFAULT)]"
      aria-labelledby="track-heading"
    >
      {/* Header strip */}
      <div className="flex items-center justify-between border-b-[3px] border-ink px-5 py-3">
        <h2 id="track-heading" className="wide text-lg font-extrabold">Track a parcel</h2>
        <span aria-hidden className="livery block h-6 w-10 rounded-sm ring-2 ring-ink" />
      </div>

      {/* From / To */}
      <div className="grid grid-cols-2 border-b-2 border-dashed border-line">
        <div className="border-r-2 border-dashed border-line px-5 py-3">
          <p className="text-xs font-semibold text-ink-mute">From</p>
          <p className="semiwide text-[15px] font-bold">Your door</p>
        </div>
        <div className="px-5 py-3">
          <p className="text-xs font-semibold text-ink-mute">To</p>
          <p className="semiwide text-[15px] font-bold">Their door</p>
        </div>
      </div>

      {/* Tracking number field */}
      <div className="px-5 pb-2 pt-4">
        <label htmlFor="tracking" className="text-xs font-semibold text-ink-mute">
          Tracking number
        </label>
        <input
          id="tracking"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          placeholder="SS-7KQ4M9X2TD"
          className="tnum mt-1 w-full border-b-[3px] border-ink bg-transparent pb-1.5 text-[26px] font-bold uppercase tracking-[0.06em] text-ink placeholder:font-semibold placeholder:normal-case placeholder:tracking-[0.06em] placeholder:text-line focus:outline-none sm:text-[28px]"
          autoComplete="off"
          spellCheck={false}
          maxLength={20}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? "tracking-error" : "tracking-hint"}
        />
        {error ? (
          <p id="tracking-error" className="mt-2 text-sm font-medium text-red-700">{error}</p>
        ) : (
          <p id="tracking-hint" className="mt-2 text-sm text-ink-mute">It&apos;s on your receipt and in your confirmation email.</p>
        )}
      </div>

      <div className="px-5 pb-5 pt-2">
        <button type="submit" className="btn-go w-full py-3.5 text-base">
          Show where it is
        </button>
      </div>

      {/* Tear-off with barcode */}
      <div aria-hidden className="perforation h-3 border-t-2 border-dashed border-line" />
      <div className="flex items-end justify-between gap-4 px-5 pb-4 pt-1">
        <Barcode value="SWIFTSHIP-WAYBILL" className="h-10 w-40 text-ink" />
        <p className="narrow text-right text-xs font-semibold leading-tight text-ink-mute">
          Worldwide
        </p>
      </div>
    </form>
  );
}
