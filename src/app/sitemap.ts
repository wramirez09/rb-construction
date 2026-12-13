import type { MetadataRoute } from "next";
import { servicePages } from "@/data/services";
import { siteUrl } from "@/data/site";

/**
 * /sitemap.xml: every page meant to rank. No lastmod, since the pages don't
 * track real edit dates and Google ignores lastmod values that aren't accurate.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${siteUrl}/` },
    ...servicePages.map((page) => ({ url: `${siteUrl}/services/${page.slug}` })),
    { url: `${siteUrl}/estimate` },
  ];
}
