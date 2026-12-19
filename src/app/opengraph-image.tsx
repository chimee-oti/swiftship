import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

// The preview card shown when the site link is shared (WhatsApp, X, LinkedIn…)
export const alt = `${site.name}: ${site.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const fontDir = join(process.cwd(), "node_modules/@fontsource/archivo/files");

export default async function OpengraphImage() {
  const [bold, regular] = await Promise.all([
    readFile(join(fontDir, "archivo-latin-800-normal.woff")),
    readFile(join(fontDir, "archivo-latin-500-normal.woff")),
  ]);
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#F3F4F1",
          padding: 72,
          fontFamily: "Archivo",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 10,
              border: "6px solid #1F2329",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              gap: 8,
              background: "#F5B800",
            }}
          >
            <div style={{ height: 8, background: "#1F2329" }} />
            <div style={{ height: 8, background: "#1F2329" }} />
          </div>
          <div style={{ fontSize: 44, fontWeight: 800, color: "#1F2329" }}>{site.name}</div>
        </div>
        <div style={{ fontSize: 92, fontWeight: 800, color: "#1F2329", lineHeight: 1.02, letterSpacing: -2 }}>
          From your door to theirs, anywhere.
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ fontSize: 32, fontWeight: 500, color: "#4A515C" }}>International parcels and freight, tracked at every scan</div>
          <div style={{ display: "flex", height: 20, width: 200, background: "#F5B800", border: "4px solid #1F2329" }} />
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Archivo", data: bold, weight: 800, style: "normal" },
        { name: "Archivo", data: regular, weight: 500, style: "normal" },
      ],
    },
  );
}
