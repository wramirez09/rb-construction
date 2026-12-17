import type { Metadata } from "next";
import { AreaSection } from "@/components/Home/AreaSection";
import { HomeHero } from "@/components/Home/HomeHero";
import { PlansSection } from "@/components/Home/PlansSection";
import { ProblemSection } from "@/components/Home/ProblemSection";
import { ProcessSection } from "@/components/Home/ProcessSection";
import { ServicesSection } from "@/components/Home/ServicesSection";
import { CtaBand } from "@/components/Sections/CtaBand";
import { FaqSection } from "@/components/Sections/FaqSection";
import { ReviewsSection } from "@/components/Sections/ReviewsSection";
import { homeFaq } from "@/data/home";
import { googleReviews } from "@/data/reviews";
import { business, siteDescription } from "@/data/site";
import { businessJsonLd, jsonLdHtml } from "@/lib/jsonLd";
import { homeTitle, pageMeta } from "@/lib/seo";

export const metadata: Metadata = {
  title: { absolute: homeTitle },
  description: siteDescription,
  ...pageMeta({
    path: "/",
    title: homeTitle,
    description: siteDescription,
    shareImage: "home",
    shareImageAlt: `${business.name}: one crew for the whole fix-it list`,
  }),
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLdHtml(businessJsonLd)}
      />
      <main className="flex flex-col leading-[normal]">
        {/* Hook → problem → solution → process → proof → CTA. */}
        <HomeHero />
        <ProblemSection />
        <ServicesSection />
        <ProcessSection />
        <PlansSection />
        <AreaSection />
        <ReviewsSection data={googleReviews} />
        <FaqSection eyebrow="FAQ" items={homeFaq} />
        <CtaBand
          title="Send us the list."
          body="One visit, one written quote for everything on it, and no obligation. Call now or send the form and we'll set up a time to look."
        />
      </main>
    </>
  );
}
