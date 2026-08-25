import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const configuredUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim() || process.env.VERCEL_URL?.trim();
  const urlValue = configuredUrl || vercelUrl || "http://localhost:3000";
  const baseUrl = /^https?:\/\//i.test(urlValue) ? urlValue : `https://${urlValue}`;

  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${baseUrl.replace(/\/$/, "")}/sitemap.xml`,
  };
}
