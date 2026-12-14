import type { IconName } from "@/components/UI/Icon";
import type { FaqItem, SiteImage } from "@/data/types";
import type { TradeSlug } from "@/data/site";

/**
 * Service pages (/services/<slug>), one per trade, all rendered by the same
 * template (src/app/services/[slug]/page.tsx).
 *
 * All copy here is draft copy pending client approval. Keep it to things the
 * business actually does: no licenses, certifications, brands, prices,
 * response times or guarantees beyond the warranty wording below.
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
  /** Hero photo. Until a trade has its own photo, the workshop photo is used. */
  heroImage?: SiteImage & { objectPosition?: string };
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

/** Hero photo for trades that don't have their own photo yet. */
export const defaultServiceHeroImage: SiteImage & { objectPosition?: string } = {
  src: "/images/home/workshop-hero.jpg",
  alt: "Sander resting on fresh-cut lumber in a workshop",
  width: 2400,
  height: 1600,
  objectPosition: "40% 45%",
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
    metaTitle: "Drywall repair & installation in Wauconda & Chicagoland",
    eyebrow: "Drywall · Greater Chicagoland",
    title: "Drywall repair & installation, finished paint-ready.",
    lead: "From a doorknob hole to a finished basement, our crew hangs, tapes and finishes drywall that's ready for paint. Serving Wauconda and the greater Chicagoland area.",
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

  {
    slug: "remodel",
    metaTitle: "Bathroom & kitchen remodeling in Wauconda & Chicagoland",
    eyebrow: "Bathroom & kitchen remodeling · Greater Chicagoland",
    title: "Bathroom & kitchen remodeling, planned and built start to finish.",
    lead: "From a few updates to a full remodel, one crew plans and builds your bathroom or kitchen start to finish. Serving Wauconda and the greater Chicagoland area.",
    // Photo: https://unsplash.com/photos/fio8T7t4AY8 (Unsplash License)
    heroImage: {
      src: "/images/services/remodel-hero.jpg",
      alt: "Kitchen with charcoal cabinets, a white range hood and a walnut island",
      width: 1800,
      height: 1200,
      objectPosition: "50% 50%",
    },
    handles: {
      title: "Every bathroom and kitchen project, from a few updates to a full remodel.",
      intro:
        "Small updates and full remodels get the same care: a clear plan, a detailed quote and one team that sees the work through.",
      items: [
        {
          icon: "bath",
          title: "Bathroom remodels",
          body: "Full bathroom remodels, from walls, tile and flooring to lighting and paint, planned and built start to finish.",
        },
        {
          icon: "home",
          title: "Kitchen remodels",
          body: "Kitchen updates and full remodels, from walls and flooring to backsplashes, trim and paint.",
        },
        {
          icon: "refresh",
          title: "Updates & refreshes",
          body: "New tile, flooring, lighting or paint when the room needs an update rather than a full remodel.",
        },
        {
          icon: "tiles",
          title: "Showers & tub surrounds",
          body: "Showers, tub surrounds, floors and backsplashes tiled and finished cleanly.",
        },
        {
          icon: "hammer",
          title: "Framing, trim & doors",
          body: "Framing for layout changes, plus new trim and doors, measured and fitted right.",
        },
        {
          icon: "roller",
          title: "Paint & finishing",
          body: "Walls patched, primed and painted to finish the room, with the prep done properly.",
        },
      ],
    },
    process: {
      title: "From first call to finished room in three steps.",
      steps: [
        estimateStep(
          "Call 224 500 4842 or send the estimate form. Tell us about the room and what you'd like to change.",
        ),
        assessStep("the space"),
        finishStep(
          "We work to the schedule we set together and see the remodel through to the finished room.",
        ),
      ],
    },
    projects: {
      intro: "Before-and-after photos from recent 1 Stop remodels around Chicagoland.",
      items: [],
    },
    faq: {
      eyebrow: "Remodeling FAQ",
      items: [
        {
          question: "Do you offer free estimates?",
          answer:
            "Yes. Every remodel starts with a free, no-obligation estimate. We look at the space and give you a detailed quote before any work begins.",
        },
        {
          question: "How long does a remodel take?",
          answer:
            "It depends on the size of the room and the scope of the work. Once we've seen the space, we'll give you a clear schedule and keep to it.",
        },
        {
          question: "Can you update part of a room instead of remodeling all of it?",
          answer:
            "Yes. We handle updates as well as full remodels, so we can take on just the tile, flooring, lighting or paint if that's all the room needs.",
        },
        {
          question: "Do you handle the different trades in a remodel?",
          answer:
            "Yes. Drywall, tiling, flooring, carpentry, electrical and painting are all trades we handle, so one team can take the project from start to finish.",
        },
        warrantyFaq,
      ],
    },
    cta: {
      title: "Get your free bathroom & kitchen remodeling estimate.",
      body: "Tell us what you'd like to change and we'll take it from there. No obligation, no surprises.",
    },
    backLinkLabel: "Back to remodeling services",
  },

  {
    slug: "carpentry",
    metaTitle: "Carpentry in Wauconda & Chicagoland",
    eyebrow: "Carpentry · Greater Chicagoland",
    title: "Carpentry and trim work, measured and fitted right.",
    lead: "From a sticking door to new trim and framing, our crew measures carefully and fits every piece right. Serving Wauconda and the greater Chicagoland area.",
    // Photo: https://unsplash.com/photos/GfYA6q5ESLI (Unsplash License)
    heroImage: {
      src: "/images/services/carpentry-hero.jpg",
      alt: "Carpenter marking a cut line on a board with a pencil",
      width: 1800,
      height: 1200,
      objectPosition: "70% 30%",
    },
    handles: {
      title: "Every carpentry job, from a small repair to new framing.",
      intro:
        "Small repairs and new work get the same care: careful measuring, tight joints and a finish that's ready for paint.",
      items: [
        {
          icon: "hammer",
          title: "Trim & molding",
          body: "Baseboards, door and window casing and other trim installed or replaced, with clean, tight joints.",
        },
        {
          icon: "logIn",
          title: "Doors",
          body: "Interior and exterior doors hung, adjusted and repaired so they open, close and latch properly.",
        },
        {
          icon: "panels",
          title: "Framing",
          body: "Wall framing for basements, additions and layout changes, built square and ready for drywall.",
        },
        {
          icon: "tool",
          title: "Repairs",
          body: "Damaged trim, loose stair treads, sticking doors and other wood repairs around the property.",
        },
        {
          icon: "maximize",
          title: "Measured to fit",
          body: "Every piece measured on site and cut to fit, so gaps and uneven lines don't show.",
        },
        {
          icon: "roller",
          title: "Paint-ready finish",
          body: "Nail holes filled and seams caulked so new carpentry is ready for paint, or painted by our crew too.",
        },
      ],
    },
    process: {
      title: "From first call to finished carpentry in three steps.",
      steps: [
        estimateStep(
          "Call 224 500 4842 or send the estimate form. Tell us what needs repair or what you'd like built.",
        ),
        assessStep("the job"),
        finishStep(
          "We work to the schedule we set together and leave the work ready for paint, or paint it, too.",
        ),
      ],
    },
    projects: {
      intro: "Before-and-after photos from recent 1 Stop carpentry jobs around Chicagoland.",
      items: [],
    },
    faq: {
      eyebrow: "Carpentry FAQ",
      items: [
        {
          question: "Do you offer free estimates?",
          answer:
            "Yes. Every carpentry job starts with a free, no-obligation estimate. We look at the work and give you a detailed quote before any work begins.",
        },
        {
          question: "Do you take on small repairs as well as bigger projects?",
          answer:
            "Yes. We handle everything from a single door or piece of trim to framing for a new room.",
        },
        {
          question: "How long does a carpentry job take?",
          answer:
            "It depends on the size of the job. Once we've seen the work, we'll give you a clear schedule and keep to it.",
        },
        {
          question: "Can you paint the trim after it's installed?",
          answer:
            "Painting is one of our trades too, so we can take new trim and doors from install to final coat in one project.",
        },
        warrantyFaq,
      ],
    },
    cta: {
      title: "Get your free carpentry estimate.",
      body: "Tell us what needs fixing and we'll take it from there. No obligation, no surprises.",
    },
    backLinkLabel: "Back to carpentry services",
  },

  {
    slug: "electrical",
    metaTitle: "Electrical repairs in Wauconda & Chicagoland",
    eyebrow: "Electrical · Greater Chicagoland",
    title: "Fixtures, outlets and electrical repairs, handled by one team.",
    lead: "From an outlet that quit to new light fixtures, we handle everyday electrical repairs around the property. Serving Wauconda and the greater Chicagoland area.",
    // Photo: https://unsplash.com/photos/U3GiK1u5j24 (Unsplash License)
    heroImage: {
      src: "/images/services/electrical-hero.jpg",
      alt: "Electrician's gloved hand holding a cable with stripped wires",
      width: 1800,
      height: 1200,
      objectPosition: "50% 45%",
    },
    handles: {
      title: "Everyday electrical work, from a single outlet to new fixtures.",
      intro:
        "Small fixes and new fixtures get the same care: a careful look at what's wrong, a clean install and a tidy finish.",
      items: [
        {
          icon: "power",
          title: "Outlets & switches",
          body: "Worn, loose or broken outlets and switches replaced, along with cracked cover plates.",
        },
        {
          icon: "sun",
          title: "Light fixtures",
          body: "Ceiling, wall and vanity lights installed or replaced in homes, rentals and businesses.",
        },
        {
          icon: "wind",
          title: "Ceiling fans",
          body: "Ceiling fans installed, replaced or repaired, including fans that wobble or stop working.",
        },
        {
          icon: "search",
          title: "Troubleshooting",
          body: "Flickering lights, dead outlets and switches that act up, tracked down and repaired.",
        },
        {
          icon: "home",
          title: "Exterior lighting",
          body: "Porch, garage and walkway lights installed or replaced.",
        },
        {
          icon: "layers",
          title: "Part of a bigger project",
          body: "Fixture and outlet work coordinated with drywall, painting or a remodel, so one team handles the whole job.",
        },
      ],
    },
    process: {
      title: "From first call to finished repair in three steps.",
      steps: [
        estimateStep(
          "Call 224 500 4842 or send the estimate form. Tell us what's not working or what you'd like installed.",
        ),
        assessStep("the problem"),
        finishStep(
          "We work to the schedule we set together and clean up when the job is done.",
        ),
      ],
    },
    projects: {
      intro: "Photos from recent 1 Stop electrical jobs around Chicagoland.",
      items: [],
    },
    faq: {
      eyebrow: "Electrical FAQ",
      items: [
        {
          question: "Do you offer free estimates?",
          answer:
            "Yes. Every electrical job starts with a free, no-obligation estimate. We look at the problem and give you a detailed quote before any work begins.",
        },
        {
          question: "What kind of electrical work do you do?",
          answer:
            "Everyday repairs and installs around the property: outlets, switches, light fixtures, ceiling fans and troubleshooting when something stops working.",
        },
        {
          question: "How long will the work take?",
          answer:
            "It depends on the job. Once we've seen it, we'll give you a clear schedule and keep to it.",
        },
        {
          question: "Can you do electrical work as part of a remodel?",
          answer:
            "Yes. Electrical is one of our ten trades, so fixture and outlet work can be scheduled alongside drywall, painting or a remodel.",
        },
        warrantyFaq,
      ],
    },
    cta: {
      title: "Get your free electrical estimate.",
      body: "Tell us what needs fixing and we'll take it from there. No obligation, no surprises.",
    },
    backLinkLabel: "Back to electrical services",
  },

  {
    slug: "flooring",
    metaTitle: "Flooring in Wauconda & Chicagoland",
    eyebrow: "Flooring · Greater Chicagoland",
    title: "Flooring installation & repair, with clean edges and transitions.",
    lead: "From a damaged plank to new floors throughout, our crew installs and repairs hardwood, laminate, vinyl and tile. Serving Wauconda and the greater Chicagoland area.",
    // Photo: https://unsplash.com/photos/otPR5svgvHw (Unsplash License)
    heroImage: {
      src: "/images/services/flooring-hero.jpg",
      alt: "Empty room with newly installed hardwood floors",
      width: 1800,
      height: 1200,
      objectPosition: "50% 60%",
    },
    handles: {
      title: "Every flooring job, from a single repair to a whole floor.",
      intro:
        "Repairs and new floors get the same care: careful prep underneath and clean edges and transitions on top.",
      items: [
        {
          icon: "flooring",
          title: "Hardwood",
          body: "Hardwood floors installed, or damaged boards repaired and blended in with the floor around them.",
        },
        {
          icon: "layers",
          title: "Laminate",
          body: "Laminate installed over a properly prepared floor, with clean cuts at walls, doorways and transitions.",
        },
        {
          icon: "panels",
          title: "Vinyl plank & sheet vinyl",
          body: "Vinyl plank and sheet vinyl installed in kitchens, bathrooms, basements and rental units.",
        },
        {
          icon: "tiles",
          title: "Tile floors",
          body: "Tile floors laid out, set and grouted, from entryways to full bathrooms.",
        },
        {
          icon: "tool",
          title: "Floor repairs",
          body: "Lifting, damaged or worn spots repaired, with boards or tiles replaced where needed.",
        },
        {
          icon: "maximize",
          title: "Transitions & trim",
          body: "Thresholds, transition strips and baseboards fitted so every edge looks finished.",
        },
      ],
    },
    process: {
      title: "From first call to finished floor in three steps.",
      steps: [
        estimateStep(
          "Call 224 500 4842 or send the estimate form. Tell us about the room and the floor you have in mind.",
        ),
        assessStep("the floor"),
        finishStep(
          "We work to the schedule we set together and clean up when the floor is done.",
        ),
      ],
    },
    projects: {
      intro: "Before-and-after photos from recent 1 Stop flooring jobs around Chicagoland.",
      items: [],
    },
    faq: {
      eyebrow: "Flooring FAQ",
      items: [
        {
          question: "Do you offer free estimates?",
          answer:
            "Yes. Every flooring job starts with a free, no-obligation estimate. We look at the floor and give you a detailed quote before any work begins.",
        },
        {
          question: "What types of flooring do you install?",
          answer:
            "Hardwood, laminate, vinyl and tile. We can talk through the options for each room when we see the space.",
        },
        {
          question: "Can you repair part of a floor instead of replacing it?",
          answer:
            "Often, yes. It depends on the damage and the flooring, so we'll look at it in person and tell you what makes sense.",
        },
        {
          question: "How long does a flooring job take?",
          answer:
            "It depends on the size of the space and the flooring. Once we've seen it, we'll give you a clear schedule and keep to it.",
        },
        warrantyFaq,
      ],
    },
    cta: {
      title: "Get your free flooring estimate.",
      body: "Tell us what needs doing and we'll take it from there. No obligation, no surprises.",
    },
    backLinkLabel: "Back to flooring services",
  },

  {
    slug: "hvac",
    metaTitle: "HVAC in Wauconda & Chicagoland",
    eyebrow: "HVAC · Greater Chicagoland",
    title: "HVAC servicing & repairs, plus seasonal checks before the weather turns.",
    lead: "From a furnace that won't keep up to routine seasonal checks, we service and repair heating and cooling. Serving Wauconda and the greater Chicagoland area.",
    // Photo: https://unsplash.com/photos/gSvCiyLnCeU (Unsplash License)
    heroImage: {
      src: "/images/services/hvac-hero.jpg",
      alt: "Central air conditioner outside a home in the rain",
      width: 1800,
      height: 1412,
      objectPosition: "90% 80%",
    },
    handles: {
      title: "Every heating and cooling job, from a seasonal check to a repair.",
      intro:
        "Seasonal checks and repairs get the same care: a careful look at what's going on and a clear explanation before any work begins.",
      items: [
        {
          icon: "thermometer",
          title: "Heating repairs",
          body: "Furnaces and heating that won't start or won't keep the place warm, checked and repaired.",
        },
        {
          icon: "wind",
          title: "Cooling repairs",
          body: "Air conditioning that won't turn on or runs without cooling, checked and repaired.",
        },
        {
          icon: "calendar",
          title: "Seasonal checks",
          body: "Heating checked before winter and cooling checked before summer, so problems show up early.",
        },
        {
          icon: "tool",
          title: "Servicing",
          body: "Routine servicing for furnaces and air conditioners, from filter changes to a check of the system.",
        },
        {
          icon: "filter",
          title: "Filters & airflow",
          body: "Filters changed, and vents and returns checked for blocked or weak airflow.",
        },
        {
          icon: "clipboard",
          title: "Maintenance plans",
          body: "Seasonal HVAC checks can be part of a custom maintenance plan for your property.",
        },
      ],
    },
    process: {
      title: "From first call to finished job in three steps.",
      steps: [
        estimateStep(
          "Call 224 500 4842 or send the estimate form. Tell us what the system is doing, or when it was last checked.",
        ),
        assessStep("the system"),
        finishStep(
          "We work to the schedule we set together and clean up when the job is done.",
        ),
      ],
    },
    projects: {
      intro: "Photos from recent 1 Stop heating and cooling jobs around Chicagoland.",
      items: [],
    },
    faq: {
      eyebrow: "HVAC FAQ",
      items: [
        {
          question: "Do you offer free estimates?",
          answer:
            "Yes. Every HVAC job starts with a free, no-obligation estimate. We look at the system and give you a detailed quote before any work begins.",
        },
        {
          question: "What HVAC work do you do?",
          answer:
            "Repairs, routine servicing and seasonal checks for heating and cooling at homes, rental properties and businesses.",
        },
        {
          question: "Can seasonal checks be part of a maintenance plan?",
          answer:
            "Yes. Seasonal maintenance checks for HVAC, plumbing and more are part of our custom maintenance plans, quoted up front for your property.",
        },
        {
          question: "How long will the work take?",
          answer:
            "It depends on what we find. Once we've seen the system, we'll give you a clear schedule and keep to it.",
        },
        warrantyFaq,
      ],
    },
    cta: {
      title: "Get your free HVAC estimate.",
      body: "Tell us what needs fixing and we'll take it from there. No obligation, no surprises.",
    },
    backLinkLabel: "Back to HVAC services",
  },

  {
    slug: "painting",
    metaTitle: "Painting in Wauconda & Chicagoland",
    eyebrow: "Painting · Greater Chicagoland",
    title: "Interior & exterior painting, with the prep done properly.",
    lead: "From one room to a whole building inside and out, our crew preps, primes and paints for a clean finish. Serving Wauconda and the greater Chicagoland area.",
    // Photo: https://unsplash.com/photos/Cl-OpYWFFm0 (Unsplash License)
    heroImage: {
      src: "/images/services/painting-hero.jpg",
      alt: "Paint roller rolling blue paint over a white wall",
      width: 1800,
      height: 1257,
      objectPosition: "40% 50%",
    },
    handles: {
      title: "Every painting job, from a single room to the whole exterior.",
      intro:
        "Small rooms and big exteriors get the same care: surfaces prepped properly so the finish goes on clean and even.",
      items: [
        {
          icon: "roller",
          title: "Interior painting",
          body: "Walls, ceilings and trim painted room by room, with the prep done properly.",
        },
        {
          icon: "home",
          title: "Exterior painting",
          body: "Siding, trim, doors and other exterior surfaces prepped and painted.",
        },
        {
          icon: "drywall",
          title: "Surface prep & repair",
          body: "Holes, cracks and dents patched and sanded so the new paint doesn't show old damage.",
        },
        {
          icon: "layers",
          title: "Priming",
          body: "Bare, patched or stained surfaces primed so the finish coat goes on even.",
        },
        {
          icon: "pencil",
          title: "Trim & doors",
          body: "Baseboards, casing and doors painted with clean, straight lines.",
        },
        {
          icon: "refresh",
          title: "Rental turnovers",
          body: "Units repainted between tenants so they're ready to show.",
        },
      ],
    },
    process: {
      title: "From first call to final coat in three steps.",
      steps: [
        estimateStep(
          "Call 224 500 4842 or send the estimate form. Tell us which rooms or surfaces need paint.",
        ),
        assessStep("the surfaces"),
        finishStep(
          "We work to the schedule we set together and leave the space clean when we're done.",
        ),
      ],
    },
    projects: {
      intro: "Before-and-after photos from recent 1 Stop painting jobs around Chicagoland.",
      items: [],
    },
    faq: {
      eyebrow: "Painting FAQ",
      items: [
        {
          question: "Do you offer free estimates?",
          answer:
            "Yes. Every painting job starts with a free, no-obligation estimate. We look at the surfaces and give you a detailed quote before any work begins.",
        },
        {
          question: "Do you paint interiors and exteriors?",
          answer: "Yes. We paint interiors and exteriors, with the prep done properly on both.",
        },
        {
          question: "Do you fix walls before painting?",
          answer:
            "Yes. Drywall is one of our trades too, so holes and cracks can be repaired before the first coat goes on.",
        },
        {
          question: "How long does a painting job take?",
          answer:
            "It depends on the size of the job and the surfaces. Once we've seen it, we'll give you a clear schedule and keep to it.",
        },
        warrantyFaq,
      ],
    },
    cta: {
      title: "Get your free painting estimate.",
      body: "Tell us what needs painting and we'll take it from there. No obligation, no surprises.",
    },
    backLinkLabel: "Back to painting services",
  },

  {
    slug: "power-washing",
    metaTitle: "Power washing in Wauconda & Chicagoland",
    eyebrow: "Power washing · Greater Chicagoland",
    title: "Power washing for siding, decks and driveways, cleaned back to bright.",
    lead: "From a stained walkway to a whole house of siding, our crew power washes outdoor surfaces back to bright. Serving Wauconda and the greater Chicagoland area.",
    // Photo: https://unsplash.com/photos/wPBLuCOLNDg (Unsplash License)
    heroImage: {
      src: "/images/services/power-washing-hero.jpg",
      alt: "Gloved hand spraying water from a power washer wand",
      width: 1800,
      height: 1200,
      objectPosition: "20% 45%",
    },
    handles: {
      title: "Every power washing job, from a walkway to the whole property.",
      intro:
        "Small spots and whole exteriors get the same care: the right approach for each surface, from siding to concrete.",
      items: [
        {
          icon: "home",
          title: "Siding",
          body: "Vinyl and other siding washed to clear dirt, mildew and grime.",
        },
        {
          icon: "droplets",
          title: "Decks",
          body: "Wood and composite decks washed to clear dirt and grime.",
        },
        {
          icon: "truck",
          title: "Driveways",
          body: "Concrete and paved driveways cleaned of built-up dirt and grime.",
        },
        {
          icon: "tiles",
          title: "Walkways & steps",
          body: "Sidewalks, walkways, steps and entryways cleaned back to bright.",
        },
        {
          icon: "columns",
          title: "Patios & fences",
          body: "Patios, fences and other outdoor surfaces cleaned back to bright.",
        },
        {
          icon: "roller",
          title: "Prep for painting",
          body: "Exterior surfaces washed before painting, so the new coat goes on clean.",
        },
      ],
    },
    process: {
      title: "From first call to clean surfaces in three steps.",
      steps: [
        estimateStep(
          "Call 224 500 4842 or send the estimate form. Tell us which surfaces need cleaning.",
        ),
        assessStep("the surfaces"),
        finishStep(
          "We work to the schedule we set together and leave the area tidy when we're done.",
        ),
      ],
    },
    projects: {
      intro: "Before-and-after photos from recent 1 Stop power washing jobs around Chicagoland.",
      items: [],
    },
    faq: {
      eyebrow: "Power washing FAQ",
      items: [
        {
          question: "Do you offer free estimates?",
          answer:
            "Yes. Every power washing job starts with a free, no-obligation estimate. We look at the surfaces and give you a detailed quote before any work begins.",
        },
        {
          question: "What can you power wash?",
          answer:
            "Siding, decks, driveways, walkways, patios and fences. Tell us what you have and we'll take a look.",
        },
        {
          question: "Can you wash the house before it's painted?",
          answer:
            "Yes. Painting is one of our trades too, so we can clean the exterior and paint it in one project.",
        },
        {
          question: "How long does power washing take?",
          answer:
            "It depends on the size of the property and the surfaces. Once we've seen it, we'll give you a clear schedule and keep to it.",
        },
      ],
    },
    cta: {
      title: "Get your free power washing estimate.",
      body: "Tell us what needs cleaning and we'll take it from there. No obligation, no surprises.",
    },
    backLinkLabel: "Back to power washing services",
  },

  {
    slug: "tiling",
    metaTitle: "Tiling in Wauconda & Chicagoland",
    eyebrow: "Tiling · Greater Chicagoland",
    title: "Tile installation & repair, laid out and finished clean.",
    lead: "From a kitchen backsplash to a full shower, our crew lays out, sets and grouts tile for a clean, even finish. Serving Wauconda and the greater Chicagoland area.",
    // Photo: https://unsplash.com/photos/ds3h6pJye7Q (Unsplash License)
    heroImage: {
      src: "/images/services/tiling-hero.jpg",
      alt: "Kitchen with a black subway tile backsplash",
      width: 1800,
      height: 1438,
      objectPosition: "65% 45%",
    },
    handles: {
      title: "Every tile job, from a backsplash to a full bathroom.",
      intro:
        "Small repairs and full installs get the same care: a careful layout, straight lines and clean grout joints.",
      items: [
        {
          icon: "flooring",
          title: "Tile floors",
          body: "Kitchen, bathroom and entryway floors tiled, from layout to grout.",
        },
        {
          icon: "tiles",
          title: "Backsplashes",
          body: "Kitchen and bathroom backsplashes laid out and set with clean, even joints.",
        },
        {
          icon: "droplet",
          title: "Showers",
          body: "Shower walls and floors tiled as part of a bathroom update or full remodel.",
        },
        {
          icon: "bath",
          title: "Tub surrounds",
          body: "Tub surrounds tiled and finished cleanly at the edges.",
        },
        {
          icon: "tool",
          title: "Tile repairs",
          body: "Cracked or loose tiles replaced and damaged grout repaired.",
        },
        {
          icon: "layers",
          title: "Regrouting",
          body: "Old, cracked or stained grout removed and replaced so the tile looks finished again.",
        },
      ],
    },
    process: {
      title: "From first call to finished tile in three steps.",
      steps: [
        estimateStep(
          "Call 224 500 4842 or send the estimate form. Tell us where the tile is going or what needs repair.",
        ),
        assessStep("the space"),
        finishStep(
          "We work to the schedule we set together and leave the tile clean and finished.",
        ),
      ],
    },
    projects: {
      intro: "Before-and-after photos from recent 1 Stop tile jobs around Chicagoland.",
      items: [],
    },
    faq: {
      eyebrow: "Tiling FAQ",
      items: [
        {
          question: "Do you offer free estimates?",
          answer:
            "Yes. Every tile job starts with a free, no-obligation estimate. We look at the space and give you a detailed quote before any work begins.",
        },
        {
          question: "What kinds of tile work do you do?",
          answer:
            "Floors, backsplashes, showers and tub surrounds, plus repairs to cracked or loose tile and damaged grout.",
        },
        {
          question: "Can you tile as part of a bathroom or kitchen remodel?",
          answer:
            "Yes. Bathroom and kitchen remodeling is one of our trades too, so tile can be part of a bigger project.",
        },
        {
          question: "How long does a tile job take?",
          answer:
            "It depends on the size of the job and the tile. Once we've seen the space, we'll give you a clear schedule and keep to it.",
        },
        warrantyFaq,
      ],
    },
    cta: {
      title: "Get your free tiling estimate.",
      body: "Tell us what needs doing and we'll take it from there. No obligation, no surprises.",
    },
    backLinkLabel: "Back to tiling services",
  },
  {
    slug: "plumbing",
    metaTitle: "Plumbing repairs in Wauconda & Chicagoland",
    eyebrow: "Plumbing · Greater Chicagoland",
    title: "Plumbing repairs, from a dripping faucet to a new water heater.",
    lead: "From a leak under the sink to fixtures for a remodel, we repair and replace plumbing around the property. Serving Wauconda and the greater Chicagoland area.",
    // No plumbing photo yet: uses the default workshop photo until one is added.
    handles: {
      title: "Every plumbing job, from a slow drain to a new fixture.",
      intro:
        "Small repairs and fixture swaps get the same care: we find the cause, explain the fix and quote it before any work begins.",
      items: [
        {
          icon: "droplet",
          title: "Leak repairs",
          body: "Dripping faucets, leaking supply lines and pipes under sinks found and fixed.",
        },
        {
          icon: "tool",
          title: "Fixture installs",
          body: "Faucets, sinks, toilets and shower valves installed or replaced.",
        },
        {
          icon: "filter",
          title: "Clogged drains",
          body: "Slow and blocked sink, tub and shower drains cleared.",
        },
        {
          icon: "thermometer",
          title: "Water heaters",
          body: "Water heaters checked, repaired or replaced when they stop keeping up.",
        },
        {
          icon: "bath",
          title: "Remodel plumbing",
          body: "Fixtures and connections for a bathroom or kitchen remodel, done by the same crew.",
        },
        {
          icon: "clipboard",
          title: "Maintenance plans",
          body: "Seasonal plumbing checks can be part of a custom maintenance plan for your property.",
        },
      ],
    },
    process: {
      title: "From first call to finished job in three steps.",
      steps: [
        estimateStep(
          "Call 224 500 4842 or send the estimate form. Tell us what's leaking, clogged or needs replacing, and add photos if you have them.",
        ),
        assessStep("the plumbing"),
        finishStep(
          "We work to the schedule we set together and clean up when the job is done.",
        ),
      ],
    },
    projects: {
      intro: "Photos from recent 1 Stop plumbing jobs around Chicagoland.",
      items: [],
    },
    faq: {
      eyebrow: "Plumbing FAQ",
      items: [
        {
          question: "Do you offer free estimates?",
          answer:
            "Yes. Every plumbing job starts with a free, no-obligation estimate. We look at the problem and give you a detailed quote before any work begins.",
        },
        {
          question: "What plumbing work do you do?",
          answer:
            "Leak repairs, fixture installs and replacements, clogged drains and water heaters at homes, rental properties and businesses.",
        },
        {
          question: "Can you do the plumbing for my remodel?",
          answer:
            "Yes. Plumbing is one of our ten trades, so fixtures and connections can be scheduled alongside the tile, drywall and paint.",
        },
        {
          question: "How long will the work take?",
          answer:
            "It depends on what we find. Once we've seen the job, we'll give you a clear schedule and keep to it.",
        },
        warrantyFaq,
      ],
    },
    cta: {
      title: "Get your free plumbing estimate.",
      body: "Tell us what needs fixing and we'll take it from there. No obligation, no surprises.",
    },
    backLinkLabel: "Back to plumbing services",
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
