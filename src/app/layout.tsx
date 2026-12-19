import type { Metadata, Viewport } from "next";
import "@fontsource-variable/archivo/wdth.css";
import "./globals.css";
import { site } from "@/lib/site";
import { baseUrl } from "@/lib/base-url";

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl()),
  title: { default: `${site.name}: ${site.tagline}`, template: `%s | ${site.name}` },
  description:
    "Door-to-door international parcel and freight delivery, with customs handled for you and live tracking on every shipment.",
};

export const viewport: Viewport = { themeColor: "#1F2329" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-paper text-ink antialiased">{children}</body>
    </html>
  );
}
