"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function TrackForm({ initial = "" }: { initial?: string; compact?: boolean }) {
  const router = useRouter();
  const [code, setCode] = useState(initial);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const clean = code.trim().toUpperCase().replace(/\s+/g, "");
    if (clean) router.push(`/track/${encodeURIComponent(clean)}`);
  }

  return (
    <form onSubmit={submit} className="flex w-full gap-2" role="search">
      <label htmlFor="track-again" className="sr-only">Tracking number</label>
      <input
        id="track-again"
        value={code}
        onChange={(e) => setCode(e.target.value)}
        placeholder="Tracking number, e.g. SS-7KQ4M9X2TD"
        className="field tnum uppercase tracking-[0.04em] placeholder:normal-case placeholder:tracking-normal"
        maxLength={20}
        autoComplete="off"
        spellCheck={false}
      />
      <button type="submit" className="btn-go shrink-0">Track</button>
    </form>
  );
}
