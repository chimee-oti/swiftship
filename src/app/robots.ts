import type { MetadataRoute } from "next";
import { baseUrl } from "@/lib/base-url";

export default function robots(): MetadataRoute.Robots {
  return {
    // Keep admin, the API and individual tracking pages out of search engines
    rules: { userAgent: "*", allow: "/", disallow: ["/admin", "/api", "/track"] },
    sitemap: `${baseUrl()}/sitemap.xml`,
  };
}
