import Link from "next/link";
import { Icon } from "@/components/UI/Icon";
import { SectionIntro } from "@/components/UI/SectionIntro";
import { tradeHref } from "@/data/services";
import { trades } from "@/data/site";

export function ServicesSection() {
  return (
    <section id="services" aria-labelledby="services-h">
      <div className="container-site flex flex-col gap-14 py-section">
        <SectionIntro
          eyebrow="Services"
          title="Every trade your property needs."
          titleId="services-h"
          aside="From a single repair to a full remodel, our crew covers it, so you're not juggling contractors."
        />
        <ul className="m-0 grid list-none grid-cols-1 gap-px md:grid-cols-2 md:[&>li:last-child:nth-child(odd)]:col-span-2 xl:grid-cols-3 xl:[&>li:last-child:nth-child(odd)]:col-span-1 overflow-hidden rounded-[18px] border border-white/[0.08] bg-white/[0.08] p-0">
          {trades.map((trade) => (
            <li key={trade.slug} className="flex">
              <Link
                href={tradeHref(trade.slug)}
                className="group flex flex-1 flex-col gap-4 bg-ground p-8 text-ink no-underline transition-[background-color] duration-150 ease-[ease] hover:bg-band"
              >
                <div className="flex items-center justify-between">
                  <span className="icon-tile h-12 w-12 rounded-xl">
                    <Icon name={trade.icon} size={22} className="text-accent" />
                  </span>
                  <Icon
                    name="arrowRight"
                    size={20}
                    strokeWidth={2}
                    className="text-faint transition-[transform,color] duration-150 ease-[ease] group-hover:translate-x-[3px] group-hover:text-accent"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <h3 className="m-0 text-[19px] font-semibold leading-[1.3] text-ink">{trade.name}</h3>
                  <span className="text-[15px] leading-[1.6] text-muted">{trade.summary}</span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
