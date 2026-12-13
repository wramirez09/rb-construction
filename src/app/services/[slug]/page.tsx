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
import { estimateHref, getServicePage, servicePages } from "@/data/services";

type Props = { params: { slug: string } };

// Every service page is generated at build time; other slugs are a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return servicePages.map((page) => ({ slug: page.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const service = getServicePage(params.slug);
  if (!service) return {};
  return {
    title: service.metaTitle,
    description: service.metaDescription ?? service.lead,
  };
}

export default function ServicePageRoute({ params }: Props) {
  const service = getServicePage(params.slug);
  if (!service) notFound();

  return (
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
  );
}
