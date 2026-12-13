import Link from "next/link";
import { Icon } from "@/components/UI/Icon";
import { planInclusions } from "@/data/home";

export function PlansSection() {
  return (
    <section
      id="plans"
      aria-labelledby="plans-h"
      className="border-y border-white/[0.06] bg-band"
    >
      <div className="container-site flex flex-wrap items-center gap-x-20 gap-y-12 py-section">
        <div className="flex min-w-0 max-w-[520px] flex-[1_1_440px] flex-col gap-4">
          <p className="eyebrow">Maintenance plans</p>
          <h2 id="plans-h" className="heading-2">
            Custom plans that keep your property in shape.
          </h2>
          <p className="m-0 text-body text-muted">
            {
              "Every plan is tailored to your property and quoted up front with a detailed breakdown, so you always know what you're paying for. No hidden costs, no surprises."
            }
          </p>
          <div className="flex pt-2">
            <Link
              href="/estimate"
              className="btn-ghost inline-flex h-[50px] items-center gap-2.5 rounded-[10px] border-white/[0.18] px-5 text-[15px] font-semibold no-underline"
            >
              Ask about a plan
              <Icon name="arrowRight" size={16} strokeWidth={2} />
            </Link>
          </div>
        </div>
        <div className="flex min-w-0 flex-[1_1_480px] flex-col gap-6 rounded-[20px] border border-white/[0.08] bg-card p-[clamp(28px,3.5vw,40px)]">
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1.5">
            <h3 className="m-0 text-[19px] font-semibold leading-[1.3] text-ink">
              {"What's included"}
            </h3>
            <span className="text-sm leading-[1.4] text-faint">
              Pricing varies with property and scope
            </span>
          </div>
          <ul className="m-0 flex list-none flex-col gap-3.5 p-0 text-base leading-[1.5] text-ink">
            {planInclusions.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <Icon
                  name="check"
                  size={18}
                  strokeWidth={2.4}
                  className="mt-[3px] flex-none text-accent"
                />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
