"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function InquiryToggle({ id, handled }: { id: string; handled: boolean }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  return (
    <button
      disabled={busy}
      onClick={async () => {
        setBusy(true);
        await fetch(`/api/admin/inquiries/${id}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ handled: !handled }),
        });
        setBusy(false);
        router.refresh();
      }}
      className="btn-ghost px-3 py-1 text-xs"
    >
      {handled ? "Reopen" : "Mark as done"}
    </button>
  );
}
