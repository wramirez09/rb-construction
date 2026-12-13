import type { Metadata } from "next";
import { AboutSection } from "@/components/Home/AboutSection";
import { HomeHero } from "@/components/Home/HomeHero";
import { PlansSection } from "@/components/Home/PlansSection";
import { ServicesSection } from "@/components/Home/ServicesSection";
import { WhySection } from "@/components/Home/WhySection";
import { CtaBand } from "@/components/Sections/CtaBand";
import { FaqSection } from "@/components/Sections/FaqSection";
import { ReviewsSection } from "@/components/Sections/ReviewsSection";
import { homeFaq } from "@/data/home";
import { googleReviews } from "@/data/reviews";
import { business, siteDescription, siteUrl } from "@/data/site";

const title = `${business.name} | Construction & maintenance in Chicagoland`;

export const metadata: Metadata = {
  title: { absolute: title },
  description: siteDescription,
};

// Known facts only: no hours or ratings until the owner confirms them.
const businessJsonLd = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  name: business.name,
  url: `${siteUrl}/`,
  // The client's own logo (dark mark on transparent), which reads on white.
  logo: `${siteUrl}/images/header/stop-logo.png`,
  address: {
    "@type": "PostalAddress",
    streetAddress: business.address.street,
    addressLocality: business.address.city,
    addressRegion: business.address.region,
    postalCode: business.address.postalCode,
    addressCountry: business.address.country,
  },
  telephone: business.phone.international,
  email: business.email,
  areaServed: "Greater Chicagoland area",
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(businessJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <main className="flex flex-col leading-[normal]">
        <HomeHero />
        <WhySection />
        <ServicesSection />
        <PlansSection />
        <AboutSection />
        <ReviewsSection data={googleReviews} />
        <FaqSection eyebrow="FAQ" items={homeFaq} />
        <CtaBand
          title="Tell us what needs doing."
          body="Get a free estimate and a plan built around your property. No obligation, no surprises."
        />
      </main>
    </>
  );
}
