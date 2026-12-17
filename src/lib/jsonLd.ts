import { serviceTowns } from "@/data/home";
import { business, siteUrl } from "@/data/site";

/** Lets other JSON-LD on the site point at the business node by id. */
export const businessId = `${siteUrl}/#business`;

/**
 * Where the business works, for schema.org `areaServed`: the three counties
 * first, then the towns named on the home page.
 */
export const areaServed = [
  ...business.serviceCounties.map((county) => ({
    "@type": "AdministrativeArea",
    name: `${county}, ${business.address.region}`,
  })),
  ...serviceTowns.map((town) => ({
    "@type": "City",
    name: `${town}, ${business.address.region}`,
  })),
];

// Known facts only: no hours, coordinates or ratings until the owner confirms them.
export const businessJsonLd = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  "@id": businessId,
  name: business.name,
  url: `${siteUrl}/`,
  // The client's own logo (dark mark on transparent), which reads on white.
  logo: `${siteUrl}/images/header/stop-logo.png`,
  address: {
    "@type": "PostalAddress",
    ...(business.address.street ? { streetAddress: business.address.street } : {}),
    addressLocality: business.address.city,
    addressRegion: business.address.region,
    postalCode: business.address.postalCode,
    addressCountry: business.address.country,
  },
  telephone: business.phone.international,
  email: business.email,
  areaServed,
};

/** Serializes JSON-LD for a <script> tag, escaping "<" so it can't close the tag. */
export function jsonLdHtml(data: unknown) {
  return { __html: JSON.stringify(data).replace(/</g, "\\u003c") };
}
