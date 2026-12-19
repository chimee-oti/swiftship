/**
 * The site's public address, used for the sitemap and share previews.
 * Set NEXT_PUBLIC_SITE_URL in Vercel once you have a custom domain;
 * until then it falls back to the Vercel production URL.
 */
export function baseUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit.replace(/\/$/, "");
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercel) return `https://${vercel}`;
  return "http://localhost:3000";
}
