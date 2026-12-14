import type { MetadataRoute } from "next";
import { SCHEMES_DATA } from "@/lib/schemesData";

const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://eligibharat.vercel.app"
).replace(/\/+$/, "");

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, changeFrequency: "weekly", priority: 1.0 },
    { url: `${SITE_URL}/schemes`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE_URL}/about`, changeFrequency: "monthly", priority: 0.7 },
    {
      url: `${SITE_URL}/how-it-works`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    { url: `${SITE_URL}/faq`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE_URL}/contact`, changeFrequency: "monthly", priority: 0.5 },
  ];

  const schemeRoutes: MetadataRoute.Sitemap = SCHEMES_DATA.map((scheme) => ({
    url: `${SITE_URL}/schemes/${scheme.slug}`,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [...staticRoutes, ...schemeRoutes];
}
