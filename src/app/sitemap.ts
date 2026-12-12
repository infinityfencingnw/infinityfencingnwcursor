import type { MetadataRoute } from "next";
import { areas } from "@/lib/areas";
import { photos } from "@/lib/gallery";
import { services } from "@/lib/services";
import { absoluteUrl } from "@/lib/site";

/** Prefer live lastmod so crawlers see freshness after deploys. */
const LAST_UPDATED = new Date();

export default function sitemap(): MetadataRoute.Sitemap {
  const page = (
    path: string,
    priority: number,
    changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"] = "monthly",
    images?: string[],
  ) => ({
    url: absoluteUrl(path),
    lastModified: LAST_UPDATED,
    changeFrequency,
    priority,
    images,
  });

  return [
    page("/", 1, "weekly", photos.slice(0, 6).map((p) => absoluteUrl(p.src))),
    page("/services", 0.9),
    ...services.map((s) => page(`/services/${s.slug}`, 0.9)),
    page("/estimate", 0.9, "weekly"),
    page("/pricing", 0.9, "monthly"),
    page("/faq", 0.8, "monthly"),
    page("/guides/fence-materials", 0.85, "monthly"),
    page("/gallery", 0.8, "monthly", photos.map((p) => absoluteUrl(p.src))),
    page("/service-areas", 0.8),
    ...areas.map((a) => page(`/service-areas/${a.slug}`, 0.75)),
    page("/contact", 0.8),
    page("/privacy-policy", 0.2, "yearly"),
  ];
}
