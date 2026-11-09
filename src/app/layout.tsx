import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "SwiftShip — Track your package",
  description: "Track your SwiftShip delivery in real time.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col bg-slate-50 text-slate-900 antialiased">
        <header className="border-b border-slate-200 bg-white">
          <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4">
            <Link href="/" className="flex items-center gap-2 text-lg font-bold text-brand-900">
              <Logo />
              SwiftShip
            </Link>
            <nav className="text-sm text-slate-600">
              <Link href="/" className="hover:text-brand-600">
                Track
              </Link>
            </nav>
          </div>
        </header>
        <main className="flex-1">{children}</main>
        <footer className="border-t border-slate-200 bg-white py-6 text-center text-xs text-slate-500">
          © {new Date().getFullYear()} SwiftShip Logistics
        </footer>
      </body>
    </html>
  );
}

function Logo() {
  return (
    <svg width="28" height="28" viewBox="0 0 32 32" aria-hidden>
      <rect width="32" height="32" rx="8" className="fill-brand-500" />
      <path d="M8 12l8-4 8 4v8l-8 4-8-4z" fill="none" stroke="white" strokeWidth="2" strokeLinejoin="round" />
      <path d="M8 12l8 4 8-4M16 16v8" fill="none" stroke="white" strokeWidth="2" strokeLinejoin="round" />
    </svg>
  );
}
