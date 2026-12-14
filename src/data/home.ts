import type { IconName } from "@/components/UI/Icon";
import { business, trades } from "@/data/site";
import type { FaqItem } from "@/data/types";

/** Home page copy, as written in the design. */

/** Hero fact strip. Facts the site already states; nothing invented. */
export const heroFacts: { value: string; label: string }[] = [
  { value: `${business.yearsOfExperience} yrs`, label: "In the trades" },
  { value: String(trades.length), label: "Trades, one crew" },
  { value: "$0", label: "Estimates, always" },
  { value: "Res/Com", label: "Residential & commercial" },
];

/** "The usual way" vs "With 1 Stop" comparison. */
export const comparison = {
  usual: [
    "A separate call, quote and schedule for every trade",
    "The painter waits on the drywaller, who waits on the electrician",
    "Nobody owns the finish when one trade's work touches another's",
    "A stack of invoices and a weekend of follow-up calls",
  ],
  oneStop: [
    "One call and one site visit for the whole list",
    "One written quote before any work starts",
    "Trades lined up in the right order by one crew",
    "Work backed by warranty, and one number to call",
  ],
};

/** "How it works" steps on the home page. */
export const processSteps: { title: string; body: string }[] = [
  {
    title: "Tell us what's on the list",
    body: "Call, or send the estimate form with the trades you need. Add photos if you have them; they help us come prepared.",
  },
  {
    title: "We walk the property",
    body: "We look at the job on site, ask the questions that change the price, and note anything else we spot along the way.",
  },
  {
    title: "You get one written quote",
    body: "A detailed quote for the whole list, before any work begins. No obligation and no pressure; you decide.",
  },
  {
    title: "One crew does the work",
    body: "We schedule the trades in the right order, so nobody is waiting on anybody, and the work is backed by warranty.",
  },
];

/** Who maintenance plans are for. */
export const planAudiences: { title: string; body: string }[] = [
  { title: "Homeowners", body: "Seasonal checks before small problems turn into big repairs." },
  { title: "Rental owners", body: "Turnovers, repairs and inspections handled by one crew." },
  { title: "Businesses", body: "Priority scheduling when something breaks, so the doors stay open." },
];

/**
 * Towns named in the "Where we work" section: Streamwood and its neighbours
 * in the northwest suburbs. Edit to match where the owner takes work; the
 * list is hidden if emptied.
 */
export const serviceTowns: string[] = [
  "Streamwood",
  "Bartlett",
  "Hanover Park",
  "Hoffman Estates",
  "Schaumburg",
  "Elgin",
  "South Elgin",
  "Carol Stream",
  "Bloomingdale",
  "Roselle",
];

export const planInclusions = [
  "Free first consultation and property assessment",
  "Routine inspections",
  "Minor and major repairs",
  "Priority scheduling for urgent requests",
  "Seasonal maintenance checks for HVAC, plumbing and more",
];

export const aboutStats: { value: string; label: string }[] = [
  { value: String(business.yearsOfExperience), label: "Years of experience" },
  { value: String(trades.length), label: "Trades, one team" },
  { value: "Free", label: "Estimates on every project" },
];

export const homeFaq: FaqItem[] = [
  {
    question: "What types of projects do you handle?",
    answer:
      "We handle residential, commercial and industrial work, from a small renovation to a large-scale build, plus ongoing maintenance once the work is done.",
  },
  {
    question: "Do you provide free estimates?",
    answer:
      "Yes. Every project starts with a free, no-obligation estimate and a detailed quote, so you know the cost from the start.",
  },
  {
    question: "How long will my project take?",
    answer:
      "It depends on the scope and complexity. After we evaluate the project, we'll give you a clear schedule and keep to it.",
  },
  {
    question: "What building maintenance do you offer?",
    answer:
      "Routine inspections, repairs, HVAC servicing, plumbing, electrical work and structural assessments to keep your building in peak condition.",
  },
  {
    question: "Is your work covered by a warranty?",
    answer:
      "Yes. We back our construction and maintenance work with warranties. The details depend on the project and the materials used.",
  },
  {
    question: "How do I get started?",
    answer:
      "Call 224 500 4842 or send the estimate form. We'll set up a free consultation, give you an estimate and plan the work around your timeline and budget.",
  },
];
