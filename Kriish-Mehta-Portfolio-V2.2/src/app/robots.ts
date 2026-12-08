import type { MetadataRoute } from "next";
export default function robots(): MetadataRoute.Robots {
 const url = process.env.NEXT_PUBLIC_SITE_URL || (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : undefined);
 return { rules: { userAgent: "*", allow: "/" }, ...(url ? { sitemap: `${url.replace(/\/$/, "")}/sitemap.xml` } : {}) };
}
