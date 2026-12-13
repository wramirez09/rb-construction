import type { IconName } from "@/components/UI/Icon";
import { business, trades } from "@/data/site";
import type { FaqItem } from "@/data/types";

/** Home page copy, as written in the design. */

export const whyItems: { icon: IconName; title: string; body: string }[] = [
  {
    icon: "tag",
    title: "Free estimates",
    body: "Transparent pricing from the start, with a detailed quote before any work begins.",
  },
  {
    icon: "shieldCheck",
    title: "Expert craftsmanship",
    body: "Quality you can trust, with warranties on our construction and maintenance work.",
  },
  {
    icon: "clock",
    title: "Timely project completion",
    body: "On schedule, every time. You get a clear timeline once we've seen the project.",
  },
  {
    icon: "calendar",
    title: "Comprehensive maintenance",
    body: "Routine inspections and seasonal checks that protect your investment long-term.",
  },
];

export const planInclusions = [
  "Free initial consultation and property assessment",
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
