import type { Metadata } from "next";
import Link from "next/link";
import Logo from "@/components/site/Logo";

export const metadata: Metadata = { title: "Admin", robots: { index: false, follow: false } };

export default function AdminRootLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <Link href="/admin" prefetch={false}><Logo /></Link>
          <Link href="/" className="text-sm text-slate-600 hover:text-ink">View website</Link>
        </div>
      </header>
      {children}
    </div>
  );
}
