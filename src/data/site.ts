import type { IconName } from "@/components/UI/Icon";

/**
 * Business facts used across the site (header, footer, estimate page,
 * JSON-LD). Keep these to confirmed facts only.
 */
export const business = {
  // No "Inc." or "LLC" until the owner confirms the legal name.
  name: "1 Stop Property Maintenance",
  tagline: "Building strong foundations, maintaining excellence.",
  serviceArea: "Serving the greater Chicagoland area",
  phone: {
    display: "224 500 4842",
    href: "tel:+12245004842",
    international: "+1-224-500-4842",
  },
  email: "sales@1stoppropertymaintenance.com",
  address: {
    /**
     * Street line of the Wauconda office. Empty until the owner confirms it;
     * pages then show only "Wauconda, IL 60084".
     */
    street: "",
    city: "Wauconda",
    region: "IL",
    postalCode: "60084",
    country: "US",
  },
  yearsOfExperience: 25,
  /**
   * Business hours, one line per entry (for example "Mon–Fri 7am–5pm").
   * Left empty until the owner confirms them; the Hours row is hidden while
   * this is empty.
   */
  hours: [] as string[],
};

/**
 * The site's public address, used for absolute URLs in the sitemap,
 * robots.txt, structured data and share images. Change this one line when the
 * custom domain is connected.
 */
export const siteUrl = "https://rb-construction-main.pages.dev";

/** Open Graph fields every page shares; pages with their own image spread these in. */
export const baseOpenGraph = {
  type: "website",
  siteName: business.name,
  locale: "en_US",
} as const;

/** Share image for pages without a photo of their own. */
export const defaultShareImage = {
  url: `${siteUrl}/images/home/workshop-hero.jpg`,
  width: 2400,
  height: 1600,
  alt: "Sander resting on fresh-cut lumber in a workshop",
};

/** Default meta description (the home hero lead). */
export const siteDescription =
  "Construction, repairs and ongoing maintenance for homes, rental properties and businesses. Ten trades, one team, and a free estimate before any work begins.";

/** Sections of the home page that the main navigation points to. */
export type SectionId = "services" | "plans" | "about" | "faq" | "contact";

export const navItems: { label: string; section: SectionId }[] = [
  { label: "Services", section: "services" },
  { label: "Maintenance plans", section: "plans" },
  { label: "About", section: "about" },
  { label: "FAQ", section: "faq" },
  { label: "Contact", section: "contact" },
];

export type TradeSlug =
  | "remodel"
  | "carpentry"
  | "drywall"
  | "electrical"
  | "flooring"
  | "hvac"
  | "painting"
  | "plumbing"
  | "power-washing"
  | "tiling";

export type Trade = {
  /** Used in /services/<slug> and as the estimate form value (?service=<slug>). */
  slug: TradeSlug;
  name: string;
  /** Label on the estimate form chip, when it differs from `name`. */
  formLabel?: string;
  /** One-liner on the home page service card (draft copy). */
  summary: string;
  icon: IconName;
};

/** The trades, in the order the home page lists them. */
export const trades: Trade[] = [
  {
    slug: "remodel",
    name: "Bathroom & kitchen remodeling",
    formLabel: "Bathroom or kitchen remodel",
    summary: "Updates and full remodels, planned and built start to finish.",
    icon: "bath",
  },
  {
    slug: "carpentry",
    name: "Carpentry",
    summary: "Trim, doors, framing and repairs, measured and fitted right.",
    icon: "hammer",
  },
  {
    slug: "drywall",
    name: "Drywall",
    summary: "Hole and crack repair, new walls and paint-ready finishing.",
    icon: "drywall",
  },
  {
    slug: "electrical",
    name: "Electrical",
    summary: "Fixtures, outlets and electrical repairs around the property.",
    icon: "bolt",
  },
  {
    slug: "flooring",
    name: "Flooring",
    summary: "Hardwood, laminate, vinyl and tile, installed or repaired.",
    icon: "flooring",
  },
  {
    slug: "hvac",
    name: "HVAC",
    summary: "Repairs, servicing and seasonal checks for heating and cooling.",
    icon: "thermometer",
  },
  {
    slug: "plumbing",
    name: "Plumbing",
    summary: "Leaks, fixtures, drains and water heaters, repaired or replaced.",
    icon: "droplet",
  },
  {
    slug: "painting",
    name: "Painting",
    summary: "Interior and exterior painting, with the prep done properly.",
    icon: "roller",
  },
  {
    slug: "power-washing",
    name: "Power washing",
    summary: "Siding, decks, driveways and walkways cleaned back to bright.",
    icon: "droplets",
  },
  {
    slug: "tiling",
    name: "Tiling",
    summary: "Floors, backsplashes, showers and tub surrounds.",
    icon: "tiles",
  },
];

/** Order of the footer's Services list and the estimate form's chips. */
export const tradeListOrder: TradeSlug[] = [
  "drywall",
  "painting",
  "flooring",
  "tiling",
  "carpentry",
  "electrical",
  "plumbing",
  "hvac",
  "power-washing",
  "remodel",
];

export function getTrade(slug: TradeSlug): Trade {
  const trade = trades.find((t) => t.slug === slug);
  if (!trade) throw new Error(`Unknown trade: ${slug}`);
  return trade;
}

/** Check-mark lines under the service page hero buttons. */
export const serviceHighlights = [
  "Free, no-obligation estimates",
  "Work backed by warranty",
  "Residential & commercial",
];

/** "What happens next" on the estimate page. */
export const estimateNextSteps = [
  { title: "We review your request", body: "and reach out to set up a visit." },
  { title: "We assess the job on site", body: "and give you a detailed quote." },
  { title: "You decide", body: "No obligation and no pressure." },
];

/** Check-mark lines at the bottom of the estimate page aside. */
export const estimateAssurances = [
  "Free, no-obligation estimates",
  `${business.yearsOfExperience} years of experience`,
  "Work backed by warranty",
  "Residential & commercial",
];
