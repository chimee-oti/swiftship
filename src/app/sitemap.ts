import type { MetadataRoute } from "next";
import { baseUrl } from "@/lib/base-url";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = baseUrl();
  const pages = ["", "/services", "/pricing", "/about", "/faq", "/contact", "/privacy"];
  return pages.map((p) => ({
    url: `${base}${p}`,
    changeFrequency: "monthly",
    priority: p === "" ? 1 : 0.7,
  }));
}
