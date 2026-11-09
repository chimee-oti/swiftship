"use client";

import { useRouter } from "next/navigation";

export default function LogoutButton() {
  const router = useRouter();
  return (
    <button
      onClick={async () => {
        await fetch("/api/admin/logout", { method: "POST" });
        router.replace("/admin/login");
        router.refresh();
      }}
      className="rounded-md border border-white/30 px-3 py-1 text-xs font-medium hover:bg-white/10"
    >
      Log out
    </button>
  );
}
