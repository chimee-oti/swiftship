"use client";

import { useState } from "react";

// Industry-standard divisor for air parcels: (L × W × H in cm) / 5000 = volumetric kg
const DIVISOR = 5000;

function num(v: string) {
  const n = parseFloat(v);
  return Number.isFinite(n) && n > 0 ? n : 0;
}

const fmt = (n: number) => (n ? n.toLocaleString("en-GB", { maximumFractionDigits: 1 }) : "0");

export default function WeightCalculator() {
  const [l, setL] = useState("");
  const [w, setW] = useState("");
  const [h, setH] = useState("");
  const [actual, setActual] = useState("");

  const volumetric = (num(l) * num(w) * num(h)) / DIVISOR;
  const real = num(actual);
  const chargeable = Math.max(volumetric, real);
  const ready = volumetric > 0 || real > 0;
  const usesVolume = volumetric > real;

  return (
    <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:items-start">
      <form onSubmit={(e) => e.preventDefault()} className="grid gap-5">
        <fieldset>
          <legend className="mb-2 text-sm font-semibold text-white">Box size in centimetres</legend>
          <div className="grid grid-cols-3 gap-3">
            <Dim id="len" label="Length" value={l} onChange={setL} />
            <Dim id="wid" label="Width" value={w} onChange={setW} />
            <Dim id="hgt" label="Height" value={h} onChange={setH} />
          </div>
        </fieldset>
        <div className="max-w-[12rem]">
          <label htmlFor="actual" className="mb-1.5 block text-sm font-semibold text-white">Actual weight (kg)</label>
          <input
            id="actual"
            className="field tnum"
            inputMode="decimal"
            type="number"
            min="0"
            step="0.1"
            placeholder="0"
            value={actual}
            onChange={(e) => setActual(e.target.value)}
          />
        </div>
      </form>

      <div aria-live="polite" className="rounded-lg border-[3px] border-white/20 p-6">
        <p className="text-sm font-semibold text-white/70">You&apos;ll be charged for</p>
        <p className="wide tnum mt-1 text-5xl font-extrabold text-signal">
          {fmt(chargeable)} <span className="text-2xl">kg</span>
        </p>
        <dl className="mt-5 grid grid-cols-2 gap-4 border-t border-white/15 pt-4 text-[15px]">
          <div>
            <dt className="text-white/60">Volumetric weight</dt>
            <dd className="tnum font-bold">{fmt(volumetric)} kg</dd>
          </div>
          <div>
            <dt className="text-white/60">Actual weight</dt>
            <dd className="tnum font-bold">{fmt(real)} kg</dd>
          </div>
        </dl>
        <p className="mt-4 text-[15px] leading-relaxed text-white/75">
          {!ready
            ? "Enter your box size and weight to see which one we charge for."
            : usesVolume
              ? "Your box is light for its size, so we charge by volume. A smaller box would cost less."
              : "Your parcel is heavy for its size, so we charge by its actual weight."}
        </p>
      </div>
    </div>
  );
}

function Dim({ id, label, value, onChange }: { id: string; label: string; value: string; onChange: (v: string) => void }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1 block text-sm text-white/70">{label}</label>
      <input
        id={id}
        className="field tnum"
        inputMode="decimal"
        type="number"
        min="0"
        placeholder="0"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}
