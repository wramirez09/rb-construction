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
  estimateHref,
  getServicePage,
  servicePages,
} from "@/data/services";
import { business, getTrade, siteUrl } from "@/data/site";
import { areaServed, businessId, jsonLdHtml } from "@/lib/jsonLd";
import { pageMeta } from "@/lib/seo";

type Props = { params: { slug: string } };

// Every service page is generated at build time; other slugs are a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return servicePages.map((page) => ({ slug: page.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const service = getServicePage(params.slug);
  if (!service) return {};
  const description = service.metaDescription ?? service.lead;
  return {
    title: service.metaTitle,
    description,
    ...pageMeta({
      path: `/services/${service.slug}`,
      title: `${service.metaTitle} | ${business.name}`,
      description,
      shareImage: service.slug,
      shareImageAlt: `${getTrade(service.slug).name} by ${business.name}`,
    }),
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

/** The trade as a schema.org Service, offered by the business in its service area. */
function serviceJsonLd(slug: Parameters<typeof getTrade>[0], description: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: getTrade(slug).name,
    serviceType: getTrade(slug).name,
    description,
    url: `${siteUrl}/services/${slug}`,
    provider: {
      "@type": "HomeAndConstructionBusiness",
      "@id": businessId,
      name: business.name,
      telephone: business.phone.international,
      url: `${siteUrl}/`,
    },
    areaServed,
  };
}

export default function ServicePageRoute({ params }: Props) {
  const service = getServicePage(params.slug);
  if (!service) notFound();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLdHtml(breadcrumbJsonLd(service.slug))}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLdHtml(
          serviceJsonLd(service.slug, service.metaDescription ?? service.lead),
        )}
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
