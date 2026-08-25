import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const configuredUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim() || process.env.VERCEL_URL?.trim();
  const urlValue = configuredUrl || vercelUrl || "http://localhost:3000";
  const siteUrl = /^https?:\/\//i.test(urlValue) ? urlValue : `https://${urlValue}`;
  const baseUrl = siteUrl.replace(/\/$/, "");

  return [{ url: baseUrl, lastModified: new Date(), changeFrequency: "monthly", priority: 1 }];
}
