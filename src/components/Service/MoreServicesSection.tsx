import Link from "next/link";
import { Icon } from "@/components/UI/Icon";
import { tradeHref } from "@/data/services";
import { trades, type TradeSlug } from "@/data/site";

const chipClass =
  "inline-flex min-h-[48px] items-center rounded-full border border-white/[0.14] px-5 text-[15px] font-medium text-ink no-underline hover:border-accent/70 hover:text-white";

/** "More from 1 Stop": links to the other trades and maintenance plans. */
export function MoreServicesSection({ current }: { current: TradeSlug }) {
  return (
    <section aria-labelledby="more-h" className="border-t border-white/[0.08]">
      <div className="container-site flex flex-col gap-8 py-[clamp(64px,7vw,96px)]">
        <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-4">
          <div className="flex flex-col gap-3">
            <p className="eyebrow">More from 1 Stop</p>
            <h2 id="more-h" className="m-0 font-display text-h2-sm font-bold text-ink text-balance">
              One call covers the rest of the property, too.
            </h2>
          </div>
          <Link
            href="/#services"
            className="inline-flex min-h-[44px] items-center gap-2 text-[15px] font-semibold text-ink no-underline"
          >
            All services
            <Icon name="arrowRight" size={16} strokeWidth={2} />
          </Link>
        </div>
        <ul className="m-0 flex list-none flex-wrap gap-3 p-0">
          {trades
            .filter((trade) => trade.slug !== current)
            .map((trade) => (
              <li key={trade.slug}>
                <Link href={tradeHref(trade.slug)} className={chipClass}>
                  {trade.name}
                </Link>
              </li>
            ))}
          <li>
            <Link href="/#plans" className={chipClass}>
              Maintenance plans
            </Link>
          </li>
        </ul>
      </div>
    </section>
  );
}
