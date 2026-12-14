import type { Metadata } from "next";
import { baseOpenGraph, business } from "@/data/site";

type PageMetaInput = {
  /** Path from the site root, such as "/" or "/services/drywall". */
  path: string;
  /** Full title as it should appear when the page is shared. */
  title: string;
  description: string;
  /** Name of a 1200×630 card in /public/images/share, without extension. */
  shareImage: string;
  shareImageAlt: string;
};

/**
 * Canonical URL, Open Graph and X/Twitter tags for one page. Relative URLs
 * resolve against `metadataBase` (siteUrl), set in the root layout.
 *
 * A page-level `openGraph` or `twitter` object replaces the layout's rather
 * than merging with it, so every page sets the full set here.
 */
export function pageMeta({
  path,
  title,
  description,
  shareImage,
  shareImageAlt,
}: PageMetaInput): Pick<Metadata, "alternates" | "openGraph" | "twitter"> {
  const image = {
    url: `/images/share/${shareImage}.jpg`,
    width: 1200,
    height: 630,
    alt: shareImageAlt,
    type: "image/jpeg",
  };
  return {
    alternates: { canonical: path },
    openGraph: { ...baseOpenGraph, url: path, title, description, images: [image] },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [{ url: image.url, alt: image.alt }],
    },
  };
}

export const homeTitle = `${business.name} | Repairs & remodeling, Wauconda IL`;
