import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/Sections/CtaBand";
import { FaqSection } from "@/components/Sections/FaqSection";
import { ReviewsSection } from "@/components/Sections/ReviewsSection";
import { HandlesSection } from "@/components/Service/HandlesSection";
import { MoreServicesSection } from "@/components/Service/MoreServicesSection";
import { ProcessSection } from "@/components/Service/ProcessSection";
import { RecentWorkSection } from "@/components/Service/RecentWorkSection";
import { ServiceHero } from "@/components/Service/ServiceHero";
import { googleReviews } from "@/data/reviews";
import {
  defaultServiceHeroImage,
  estimateHref,
  getServicePage,
  servicePages,
} from "@/data/services";
import { baseOpenGraph, getTrade, siteUrl } from "@/data/site";

type Props = { params: { slug: string } };

// Every service page is generated at build time; other slugs are a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return servicePages.map((page) => ({ slug: page.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const service = getServicePage(params.slug);
  if (!service) return {};
  const hero = service.heroImage ?? defaultServiceHeroImage;
  return {
    title: service.metaTitle,
    description: service.metaDescription ?? service.lead,
    // A page-level openGraph replaces the layout's, so the shared fields are
    // spread back in. The trade's hero photo is its share image.
    openGraph: {
      ...baseOpenGraph,
      images: [
        { url: `${siteUrl}${hero.src}`, width: hero.width, height: hero.height, alt: hero.alt },
      ],
    },
  };
}

/** Mirrors the visible breadcrumb trail in ServiceHero: Home / Services / <trade>. */
function breadcrumbJsonLd(slug: Parameters<typeof getTrade>[0]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${siteUrl}/` },
      { "@type": "ListItem", position: 2, name: "Services", item: `${siteUrl}/#services` },
      {
        "@type": "ListItem",
        position: 3,
        name: getTrade(slug).name,
        item: `${siteUrl}/services/${slug}`,
      },
    ],
  };
}

export default function ServicePageRoute({ params }: Props) {
  const service = getServicePage(params.slug);
  if (!service) notFound();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbJsonLd(service.slug)).replace(/</g, "\\u003c"),
        }}
      />
      <main className="flex flex-col leading-[normal]">
        <ServiceHero service={service} />
        <HandlesSection handles={service.handles} />
        <ProcessSection process={service.process} />
        <RecentWorkSection projects={service.projects} />
        <ReviewsSection data={googleReviews} />
        <FaqSection eyebrow={service.faq.eyebrow} items={service.faq.items} />
        <MoreServicesSection current={service.slug} />
        <CtaBand
          title={service.cta.title}
          body={service.cta.body}
          estimateHref={estimateHref(service.slug)}
        />
      </main>
    </>
  );
}
