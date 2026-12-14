import Image from "next/image";
import Link from "next/link";
import { Breadcrumbs } from "@/components/UI/Breadcrumbs";
import { Icon } from "@/components/UI/Icon";
import { defaultServiceHeroImage, estimateHref, type ServicePage } from "@/data/services";
import { business, getTrade, serviceHighlights } from "@/data/site";

export function ServiceHero({ service }: { service: ServicePage }) {
  const heroImage = service.heroImage ?? defaultServiceHeroImage;

  return (
    <section aria-labelledby="hero-h" className="border-b border-white/[0.08]">
      <div className="container-site flex flex-col gap-9 pb-[clamp(64px,7vw,104px)] pt-7">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Services", href: "/#services" },
            { label: getTrade(service.slug).name },
          ]}
        />
        <div className="flex flex-wrap items-center gap-[clamp(40px,5vw,72px)]">
          <div className="flex min-w-0 flex-[1_1_480px] flex-col gap-8">
            <div className="flex flex-col gap-5">
              <p className="eyebrow">{service.eyebrow}</p>
              <h1 id="hero-h" className="heading-1">
                {service.title}
              </h1>
              <p className="m-0 max-w-[540px] text-lead text-muted">{service.lead}</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href={estimateHref(service.slug)}
                className="btn-red inline-flex h-[54px] items-center gap-2.5 rounded-[10px] px-6 text-base font-semibold no-underline"
              >
                Get a free estimate
                <Icon name="arrowRight" size={18} strokeWidth={2} />
              </Link>
              <a
                href={business.phone.href}
                className="btn-ghost inline-flex h-[54px] items-center gap-2.5 rounded-[10px] border-white/[0.18] px-[22px] text-base font-semibold no-underline"
              >
                <Icon name="phone" size={18} className="text-accent" />
                Call {business.phone.display}
              </a>
            </div>
            <ul className="m-0 flex list-none flex-wrap gap-x-6 gap-y-2.5 p-0 text-sm leading-[1.4] text-muted">
              {serviceHighlights.map((highlight) => (
                <li key={highlight} className="flex items-center gap-2">
                  <Icon name="check" size={16} strokeWidth={2.4} className="flex-none text-accent" />
                  {highlight}
                </li>
              ))}
            </ul>
          </div>
          <div className="relative min-w-0 flex-[1_1_440px]">
            <Image
              src={heroImage.src}
              alt={heroImage.alt}
              width={heroImage.width}
              height={heroImage.height}
              priority
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="block h-[clamp(320px,40vw,560px)] w-full rounded-[20px] object-cover"
              style={{ objectPosition: heroImage.objectPosition }}
            />
            <div className="absolute bottom-5 left-5 flex items-center gap-4 rounded-[14px] border border-white/[0.12] bg-ground/[0.88] py-4 pl-[18px] pr-5">
              <span className="font-display text-[40px] font-bold leading-none tracking-[-0.02em] text-ink">
                {business.yearsOfExperience}
              </span>
              <span className="flex flex-col gap-0.5">
                <span className="text-sm font-semibold leading-[normal] text-ink">
                  Years of experience
                </span>
                <span className="text-[13px] leading-[normal] text-muted">
                  Construction &amp; property maintenance
                </span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
