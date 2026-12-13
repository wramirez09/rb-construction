import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/UI/Icon";
import { tradeHref } from "@/data/services";
import { business, trades } from "@/data/site";

export function HomeHero() {
  return (
    <section
      aria-labelledby="hero-h"
      className="relative overflow-hidden border-b border-white/[0.08] bg-ground"
    >
      <Image
        src="/images/home/workshop-hero.jpg"
        alt="Sander resting on fresh-cut lumber in a workshop"
        width={2400}
        height={1600}
        priority
        className="hero-img absolute right-0 top-0 block h-full w-[64%] object-cover object-[40%_45%]"
      />
      <div aria-hidden="true" className="hero-scrim absolute inset-0" />
      <div className="relative mx-auto flex min-h-[700px] max-w-site flex-col justify-between gap-16 px-gutter pb-9 pt-[clamp(64px,8vw,112px)]">
        <div className="flex max-w-[640px] flex-col gap-8">
          <div className="flex flex-col gap-5">
            <p className="eyebrow">Construction &amp; property maintenance · Greater Chicagoland</p>
            <h1 id="hero-h" className="m-0 font-display text-h1-home font-bold text-ink text-balance">
              One call for every repair, remodel and routine check.
            </h1>
            <p className="m-0 max-w-[560px] text-lead text-muted">
              Construction, repairs and ongoing maintenance for homes, rental properties and
              businesses. Nine trades, one team, and a free estimate before any work begins.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/estimate"
              className="btn-red inline-flex h-[54px] items-center gap-2.5 rounded-[10px] px-6 text-base font-semibold no-underline"
            >
              Get a free estimate
              <Icon name="arrowRight" size={18} strokeWidth={2} />
            </Link>
            <a
              href={business.phone.href}
              className="btn-ghost inline-flex h-[54px] items-center gap-2.5 rounded-[10px] border-white/20 bg-ground/50 px-[22px] text-base font-semibold no-underline"
            >
              <Icon name="phone" size={18} className="text-accent" />
              Call {business.phone.display}
            </a>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-white/[0.12] pt-6">
          <span className="text-eyebrow font-semibold uppercase text-faint">Our trades</span>
          <ul className="m-0 flex list-none flex-wrap gap-x-6 gap-y-0 p-0 text-[15px] font-medium leading-[1.4] md:gap-y-2">
            {trades.map((trade) => (
              <li key={trade.slug}>
                {/* 44px tall tap targets on phones; compact text links from 720px up. */}
                <Link
                  href={tradeHref(trade.slug)}
                  className="inline-flex min-h-[44px] items-center text-trade no-underline hover:text-white md:min-h-0"
                >
                  {trade.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
