import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/UI/Icon";
import { Magnetic } from "@/components/UI/Magnetic";
import { heroFacts } from "@/data/home";
import { business, tradeListOrder, getTrade } from "@/data/site";

/**
 * Home hero. Signage-scale headline, then a split: the workshop photo and a
 * "What's on your list?" ticket. The ticket is a plain GET form to /estimate,
 * so ticking trades and pressing the button pre-fills the estimate form, with
 * or without JavaScript.
 */
export function HomeHero() {
  return (
    <section aria-labelledby="hero-h" className="relative overflow-hidden bg-ground">
      <div className="container-site pt-[clamp(40px,6vw,88px)]">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4 border-b border-white/10 pb-5">
          <p className="label text-accent" data-reveal="load">
            Construction &amp; property maintenance
          </p>
          <p className="label text-faint" data-reveal="load" style={{ "--i": 1 } as React.CSSProperties}>
            {business.address.city}, {business.address.region} · Greater Chicagoland
          </p>
        </div>

        <h1
          id="hero-h"
          className="condensed m-0 mt-[clamp(24px,3vw,40px)] max-w-[17ch] font-display text-mega font-extrabold uppercase text-ink"
          data-reveal="load"
        >
          One crew for the whole <span className="text-brand">fix‑it list.</span>
        </h1>

        <div className="mt-[clamp(28px,3.5vw,48px)] grid gap-x-12 gap-y-8 lg:grid-cols-12">
          <div className="flex flex-col gap-7 lg:col-span-6" data-reveal="load" style={{ "--i": 1 } as React.CSSProperties}>
            <p className="m-0 max-w-[54ch] text-lead text-muted">
              Drywall to HVAC, a leaky shower to a full kitchen. Tell us what&apos;s on your list,
              we walk the property, and you get one written quote before any work starts. For
              homes, rental properties and businesses across Chicagoland.
            </p>
            <div className="flex flex-wrap gap-3">
              <Magnetic>
                <Link
                  href="/estimate"
                  className="btn-red inline-flex h-[56px] items-center gap-2.5 rounded-[10px] px-7 text-base font-semibold no-underline"
                >
                  Get a free estimate
                  <Icon name="arrowRight" size={18} strokeWidth={2} />
                </Link>
              </Magnetic>
              <a
                href={business.phone.href}
                className="btn-ghost inline-flex h-[56px] items-center gap-2.5 rounded-[10px] px-[22px] text-base font-semibold no-underline"
              >
                <Icon name="phone" size={18} className="text-accent" />
                Call {business.phone.display}
              </a>
            </div>
          </div>

          <dl className="m-0 grid grid-cols-2 gap-px self-end overflow-hidden rounded-[14px] border border-white/10 bg-white/10 lg:col-span-6 sm:grid-cols-4">
            {heroFacts.map((fact, i) => (
              <div
                key={fact.label}
                className="flex flex-col-reverse gap-1.5 bg-ground px-4 py-4"
                data-reveal="load"
                style={{ "--i": i + 2 } as React.CSSProperties}
              >
                <dt className="text-[13px] leading-[1.35] text-muted">{fact.label}</dt>
                <dd className="condensed m-0 font-display text-[30px] font-bold leading-none text-ink">
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <div className="container-site pb-[clamp(56px,7vw,104px)] pt-[clamp(36px,4vw,56px)]">
        <div className="grid gap-5 lg:grid-cols-12">
          <div className="relative order-2 min-h-[240px] overflow-hidden rounded-[20px] lg:order-1 lg:col-span-7" data-reveal="clip-load">
            <div data-parallax="0.12" className="absolute inset-x-0 -inset-y-[12%]">
              <Image
                src="/images/home/workshop-hero.jpg"
                alt="Sander resting on fresh-cut lumber in a workshop"
                width={2400}
                height={1600}
                priority
                sizes="(min-width: 1024px) 58vw, 100vw"
                className="h-full w-full object-cover object-[40%_45%]"
              />
            </div>
            <div
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-ground/80 to-transparent"
            />
            <p className="label absolute bottom-5 left-5 text-ink/90">
              Free estimate · Written quote first · No obligation
            </p>
          </div>

          <form
            action="/estimate"
            method="get"
            aria-labelledby="ticket-h"
            className="order-1 flex flex-col gap-5 rounded-[20px] border border-white/10 bg-band p-[clamp(22px,2.6vw,32px)] lg:order-2 lg:col-span-5"
            data-reveal="load"
            style={{ "--i": 1 } as React.CSSProperties}
          >
            <div className="flex items-baseline justify-between gap-4 border-b border-dashed border-white/15 pb-4">
              <h2 id="ticket-h" className="m-0 font-display text-[22px] font-bold leading-tight text-ink">
                What&apos;s on your list?
              </h2>
              <span className="label text-faint">Tick all that apply</span>
            </div>
            <fieldset className="m-0 border-0 p-0">
              <legend className="sr-only">Trades you need</legend>
              <div className="grid grid-cols-1 gap-2 min-[420px]:grid-cols-2">
                {tradeListOrder.map((slug) => {
                  const trade = getTrade(slug);
                  return (
                    <label
                      key={slug}
                      className={`pick ${slug === "remodel" ? "min-[420px]:col-span-2" : ""}`}
                    >
                      <input type="checkbox" name="service" value={slug} />
                      {trade.formLabel ?? trade.name}
                    </label>
                  );
                })}
              </div>
            </fieldset>
            <button
              type="submit"
              className="btn-red inline-flex h-[54px] w-full items-center justify-center gap-2.5 rounded-[10px] border-0 text-base font-semibold"
            >
              Start my free estimate
              <Icon name="arrowRight" size={18} strokeWidth={2} />
            </button>
            <p className="m-0 text-center text-sm leading-[1.5] text-muted">
              Rather talk it through?{" "}
              <a href={business.phone.href} className="whitespace-nowrap font-semibold text-ink underline">
                Call {business.phone.display}
              </a>
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
