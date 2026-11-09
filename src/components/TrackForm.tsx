"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function TrackForm({ initial = "", compact = false }: { initial?: string; compact?: boolean }) {
  const router = useRouter();
  const [code, setCode] = useState(initial);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const clean = code.trim().toUpperCase().replace(/\s+/g, "");
    if (clean) router.push(`/track/${encodeURIComponent(clean)}`);
  }

  return (
    <form onSubmit={submit} className={`flex w-full gap-2 ${compact ? "" : "flex-col sm:flex-row"}`}>
      <input
        value={code}
        onChange={(e) => setCode(e.target.value)}
        placeholder="Enter tracking number, e.g. SS-7KQ4M9X2TD"
        className={`input ${compact ? "" : "py-3 text-base"} font-mono uppercase placeholder:font-sans placeholder:normal-case`}
        aria-label="Tracking number"
        maxLength={20}
        autoComplete="off"
        spellCheck={false}
      />
      <button type="submit" className={`btn-primary ${compact ? "" : "px-6 py-3 text-base"}`}>
        Track
      </button>
    </form>
  );
}
