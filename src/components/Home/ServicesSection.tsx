import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/UI/Icon";
import {
  defaultServiceHeroImage,
  getServicePage,
  tradeHref,
} from "@/data/services";
import { getTrade, trades, type TradeSlug } from "@/data/site";

/**
 * Bento of the trades, each on its own photo. Cell sizes vary on
 * purpose: remodeling (the biggest jobs) leads, plumbing and power washing
 * close as a pair of wide cells. Grid placement only applies from 1024px; below that it
 * is two columns, then one.
 */
const layout: { slug: TradeSlug; cell: string }[] = [
  {
    slug: "remodel",
    cell: "lg:col-span-6 lg:row-span-2 min-h-[340px] lg:min-h-[560px]",
  },
  { slug: "carpentry", cell: "lg:col-span-3" },
  { slug: "painting", cell: "lg:col-span-3" },
  { slug: "drywall", cell: "lg:col-span-3" },
  { slug: "tiling", cell: "lg:col-span-3" },
  { slug: "electrical", cell: "lg:col-span-4" },
  { slug: "hvac", cell: "lg:col-span-4" },
  { slug: "flooring", cell: "lg:col-span-4" },
  { slug: "plumbing", cell: "lg:col-span-6 lg:min-h-[240px]" },
  { slug: "power-washing", cell: "lg:col-span-6 lg:min-h-[240px]" },
];

export function ServicesSection() {
  return (
    <section id="services" aria-labelledby="services-h" className="bg-ground">
      <div className="container-site flex flex-col gap-12 py-section">
        <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-6">
          <div className="flex max-w-[680px] flex-col gap-5">
            <p className="label text-accent" data-reveal>
              Services · {trades.length} trades
            </p>
            <h2
              id="services-h"
              className="condensed m-0 font-display text-display-2 font-extrabold uppercase text-ink text-balance"
              data-reveal
            >
              Every trade your property needs. One crew.
            </h2>
          </div>
          <p className="m-0 max-w-[400px] text-body text-muted" data-reveal>
            From a single repair to a full remodel, our crew covers it, so
            you&apos;re not juggling contractors. Pick a trade to see what we
            handle.
          </p>
        </div>

        <ul className="m-0 grid list-none grid-cols-1 gap-3 p-0 sm:grid-cols-2 lg:grid-cols-12">
          {layout.map(({ slug, cell }, index) => {
            const trade = getTrade(slug);
            const image =
              getServicePage(slug)?.heroImage ?? defaultServiceHeroImage;
            const big = index === 0;
            const wide = slug === "power-washing";
            return (
              <li
                key={slug}
                className={`flex min-h-[220px] sm:min-h-[260px] ${cell}`}
                data-reveal
                style={{ "--i": index % 4 } as React.CSSProperties}
              >
                <Link
                  href={tradeHref(slug)}
                  className="bento-cell group relative flex flex-1 flex-col justify-end overflow-hidden rounded-[18px] border border-white/10 p-6 text-ink no-underline"
                >
                  <span
                    data-parallax={big || wide ? "0.1" : "0.07"}
                    className="absolute inset-x-0 -inset-y-[10%] block"
                  >
                    <Image
                      src={image.src}
                      alt=""
                      width={image.width}
                      height={image.height}
                      sizes={
                        big
                          ? "(min-width: 1024px) 50vw, 100vw"
                          : "(min-width: 1024px) 34vw, (min-width: 640px) 50vw, 100vw"
                      }
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-cover"
                      style={{
                        objectPosition: wide ? "50% 55%" : image.objectPosition,
                      }}
                    />
                  </span>
                  <span
                    aria-hidden="true"
                    className={`absolute inset-0 ${
                      wide
                        ? "bg-gradient-to-r from-ground via-ground/80 to-ground/10"
                        : "bg-gradient-to-t from-ground via-ground/70 to-ground/10"
                    }`}
                  />
                  <span className="relative flex items-end justify-between gap-4">
                    <span className="flex flex-col gap-2">
                      <span className="label text-accent">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span
                        className={`condensed font-display font-bold uppercase leading-[0.95] ${
                          big ? "text-[clamp(34px,4vw,56px)]" : "text-[28px]"
                        }`}
                      >
                        {trade.name}
                      </span>
                      <span className="max-w-[44ch] text-[15px] leading-[1.55] text-trade">
                        {trade.summary}
                      </span>
                    </span>
                    <span className="flex h-11 w-11 flex-none items-center justify-center rounded-full border border-white/25 transition-colors duration-300 group-hover:border-brand group-hover:bg-brand">
                      <Icon name="arrowRight" size={18} strokeWidth={2} />
                    </span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
