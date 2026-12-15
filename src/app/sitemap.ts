import type { MetadataRoute } from "next";
import { LOCALES } from "@/lib/format";
import { getAllCanonicalSlugs } from "@/lib/properties";

const BASE = "https://www.residencial-masnou.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes: MetadataRoute.Sitemap = [];
  const staticPaths = ["", "/properties", "/rentals", "/services", "/sell", "/about", "/contact", "/privacy"];
  const now = new Date();

  for (const locale of LOCALES) {
    for (const p of staticPaths) {
      routes.push({
        url: `${BASE}/${locale}${p}`,
        lastModified: now,
        changeFrequency: p === "" || p === "/properties" ? "daily" : "monthly",
        priority: p === "" ? 1.0 : p === "/properties" || p === "/rentals" ? 0.9 : 0.7,
      });
    }
  }

  const slugs = getAllCanonicalSlugs();
  for (const locale of LOCALES) {
    for (const slug of slugs) {
      routes.push({
        url: `${BASE}/${locale}/properties/${slug}`,
        lastModified: now,
        changeFrequency: "weekly",
        priority: 0.8,
      });
    }
  }

  return routes;
}
