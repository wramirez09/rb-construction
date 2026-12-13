import type { IconName } from "@/components/UI/Icon";
import type { FaqItem, SiteImage } from "@/data/types";
import type { TradeSlug } from "@/data/site";

/**
 * Service pages (/services/<slug>), rendered by one template
 * (src/app/services/[slug]/page.tsx). Add a trade's page by adding one object
 * to `servicePages`; links to that trade then switch from the estimate form to
 * the new page automatically.
 *
 * The drywall copy is draft copy from the design, pending client approval.
 */
export type ServicePage = {
  slug: TradeSlug;
  /** <title> text before " | 1 Stop Property Maintenance". */
  metaTitle: string;
  /** Meta description; defaults to `lead`. */
  metaDescription?: string;
  eyebrow: string;
  title: string;
  lead: string;
  heroImage: SiteImage & { objectPosition?: string };
  /** "What we handle": heading, intro and six items. */
  handles: {
    title: string;
    intro: string;
    items: { icon: IconName; title: string; body: string }[];
  };
  /** "How it works": heading and steps. */
  process: {
    title: string;
    steps: { title: string; body: string }[];
  };
  /**
   * "Recent work": real project photos only. The section is hidden while
   * `items` is empty.
   */
  projects: {
    intro: string;
    items: (SiteImage & { jobType: string; town?: string })[];
  };
  faq: { eyebrow: string; items: FaqItem[] };
  /** Red band at the bottom of the page. */
  cta: { title: string; body: string };
  /** Label of the link back to this page on the estimate confirmation. */
  backLinkLabel: string;
};

const warrantyFaq: FaqItem = {
  question: "Is your work covered by a warranty?",
  answer:
    "Yes. We stand behind our work with a warranty. The details depend on the project and the materials used, and we'll spell them out in your quote.",
};

const estimateStep = (body: string) => ({ title: "Request a free estimate", body });
const assessStep = (what: string) => ({
  title: "We assess it on site",
  body: `We look at ${what} in person and give you a detailed quote before any work begins, so there are no surprises later.`,
});
const finishStep = (body: string) => ({ title: "We finish on schedule", body });

export const servicePages: ServicePage[] = [
  {
    slug: "drywall",
    metaTitle: "Drywall repair & installation",
    eyebrow: "Drywall · Greater Chicagoland",
    title: "Drywall repair & installation, finished paint-ready.",
    lead: "From a doorknob hole to a finished basement, our crew hangs, tapes and finishes drywall that's ready for paint. Serving Streamwood and the greater Chicagoland area.",
    heroImage: {
      src: "/images/services/drywall-hero.jpg",
      alt: "Crew member sanding a ceiling from a ladder on a renovation job",
      width: 1800,
      height: 1200,
      objectPosition: "42% 50%",
    },
    handles: {
      title: "Every drywall job, from a small patch to a full finish.",
      intro:
        "Small repairs and new walls get the same care: clean cuts, tight seams and a surface that disappears under paint.",
      items: [
        {
          icon: "drywall",
          title: "Hole & crack repair",
          body: "Doorknob holes, nail pops, settling cracks and dented corners, patched and blended so the repair disappears under paint.",
        },
        {
          icon: "droplet",
          title: "Water-damage replacement",
          body: "Stained, soft or sagging sections cut out and replaced, then taped and finished to match the wall around them.",
        },
        {
          icon: "panels",
          title: "New walls & basements",
          body: "Hanging and finishing for basements, additions and remodels, from a single partition wall to a whole floor.",
        },
        {
          icon: "layers",
          title: "Taping & finishing",
          body: "Seams taped, mudded and sanded in clean, feathered coats for a smooth surface that's ready for primer and paint.",
        },
        {
          icon: "texture",
          title: "Texture matching",
          body: "Knockdown, orange peel or smooth, matched to the surrounding wall or ceiling so the patch doesn't show.",
        },
        {
          icon: "ceiling",
          title: "Ceiling repair",
          body: "Cracked, stained or sagging ceilings repaired, re-taped and refinished, including high and hard-to-reach spots.",
        },
      ],
    },
    process: {
      title: "From first call to finished wall in three steps.",
      steps: [
        estimateStep(
          "Call 224 500 4842 or send the estimate form. Tell us what's damaged or what you're building.",
        ),
        assessStep("the wall"),
        finishStep(
          "We work to the schedule we set together and leave the wall ready for paint, or paint it, too.",
        ),
      ],
    },
    projects: {
      intro: "Before-and-after photos from recent 1 Stop drywall jobs around Chicagoland.",
      items: [],
    },
    faq: {
      eyebrow: "Drywall FAQ",
      items: [
        {
          question: "Do you offer free estimates?",
          answer:
            "Yes. Every drywall job starts with a free, no-obligation estimate. We assess the damage or the space and give you a detailed quote before any work begins.",
        },
        {
          question: "How long does a drywall repair take?",
          answer:
            "It depends on the size of the job and the drying time between coats. Once we've seen the work, we'll give you a clear schedule and keep to it.",
        },
        {
          question: "Can you match my existing wall texture?",
          answer:
            "Yes. We match common finishes like knockdown, orange peel and smooth so the repair blends into the wall around it.",
        },
        {
          question: "Do you paint after the repair?",
          answer:
            "Painting is one of our trades too, so we can take the wall from patch to final coat in one project.",
        },
        warrantyFaq,
      ],
    },
    cta: {
      title: "Get your free drywall estimate.",
      body: "Tell us what needs fixing and we'll take it from there. No obligation, no surprises.",
    },
    backLinkLabel: "Back to drywall services",
  },
];

export function getServicePage(slug: string): ServicePage | undefined {
  return servicePages.find((page) => page.slug === slug);
}

/** Estimate form URL with a trade pre-selected. */
export function estimateHref(slug?: TradeSlug): string {
  return slug ? `/estimate?service=${slug}` : "/estimate";
}

/**
 * Where a link to a trade goes: its service page when one exists, otherwise
 * the estimate form with that trade pre-selected.
 */
export function tradeHref(slug: TradeSlug): string {
  return getServicePage(slug) ? `/services/${slug}` : estimateHref(slug);
}
