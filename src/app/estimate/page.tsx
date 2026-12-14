import type { Metadata } from "next";
import { EstimateAside } from "@/components/Estimate/EstimateAside";
import EstimateForm from "@/components/Estimate/EstimateForm";
import { Breadcrumbs } from "@/components/UI/Breadcrumbs";
import { servicePages } from "@/data/services";
import { business } from "@/data/site";
import { pageMeta } from "@/lib/seo";

const description =
  "Share a few details and we'll follow up to schedule your free, no-obligation estimate. Prefer to talk? Call 224 500 4842.";

const title = "Free estimate";

export const metadata: Metadata = {
  title,
  description,
  ...pageMeta({
    path: "/estimate",
    title: `${title} | ${business.name}`,
    description,
    shareImage: "estimate",
    shareImageAlt: `Request a free estimate from ${business.name}`,
  }),
};

const servicePageLinks = Object.fromEntries(
  servicePages.map((page) => [
    page.slug,
    { href: `/services/${page.slug}`, label: page.backLinkLabel },
  ]),
);

export default function EstimatePage() {
  return (
    <main className="flex flex-col leading-[normal]">
      <section aria-labelledby="est-h">
        <div className="container-site flex w-full flex-col gap-10 pb-section pt-7">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Free estimate" }]} />
          <div className="flex max-w-[760px] flex-col gap-5">
            <p className="eyebrow">Free estimate</p>
            <h1 id="est-h" className="heading-1">
              Tell us about the job.
            </h1>
            <p className="m-0 max-w-[620px] text-lead text-muted">
              {"Share a few details and we'll follow up to schedule your free, no-obligation estimate. Prefer to talk? Call "}
              <a href={business.phone.href} className="whitespace-nowrap font-semibold text-ink underline">
                {business.phone.display}
              </a>
              .
            </p>
          </div>
          <div className="flex flex-wrap items-start gap-x-12 gap-y-8">
            <div className="min-w-0 flex-[999_1_620px]">
              <EstimateForm servicePageLinks={servicePageLinks} />
            </div>
            <EstimateAside />
          </div>
        </div>
      </section>
    </main>
  );
}
