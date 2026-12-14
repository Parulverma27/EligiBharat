import type { MetadataRoute } from "next";
import rawCatalog from "@/data/fullCatalog.json";
import type { CatalogItem } from "@/lib/catalogSearch";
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

  const directoryRoutes: MetadataRoute.Sitemap = (rawCatalog as CatalogItem[])
    .filter((item) => !item.verified)
    .map((item) => ({
      url: `${SITE_URL}/directory/${item.slug}`,
      changeFrequency: "monthly",
      priority: 0.5,
    }));

  return [...staticRoutes, ...schemeRoutes, ...directoryRoutes];
}
