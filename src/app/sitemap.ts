import type { MetadataRoute } from "next";
import { canonicalUrl, ROUTES } from "@/services/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return ROUTES.filter((r) => r.indexable !== false).map((route) => ({
    url: canonicalUrl(route.path),
    changeFrequency: route.path === "/" ? "weekly" : "monthly",
    priority: route.path === "/" ? 1 : 0.8,
  }));
}
