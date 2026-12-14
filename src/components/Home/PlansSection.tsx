import Link from "next/link";
import { Icon } from "@/components/UI/Icon";
import { planAudiences, planInclusions } from "@/data/home";

/** Maintenance plans, laid out like a spec sheet on paper. */
export function PlansSection() {
  return (
    <section id="plans" aria-labelledby="plans-h" className="paper">
      <div className="container-site flex flex-col gap-14 py-section">
        <div className="grid gap-x-16 gap-y-8 lg:grid-cols-12">
          <div className="flex flex-col gap-6 lg:col-span-7">
            <p className="label text-brick" data-reveal>
              Maintenance plans
            </p>
            <h2
              id="plans-h"
              className="condensed m-0 font-display text-display-2 font-extrabold uppercase text-soot text-balance"
              data-reveal
            >
              Stop finding problems the expensive way.
            </h2>
          </div>
          <div className="flex flex-col justify-end gap-6 lg:col-span-5" data-reveal>
            <p className="m-0 text-lead text-slate">
              A plan puts your property on a schedule: routine inspections, seasonal checks and
              priority scheduling when something breaks. Built around your property and quoted up
              front with a line-by-line breakdown. No hidden costs.
            </p>
            <div>
              <Link
                href="/estimate"
                className="inline-flex h-[52px] items-center gap-2.5 rounded-[10px] bg-soot px-6 text-[15px] font-semibold text-white no-underline transition-colors hover:bg-black"
              >
                Ask about a plan
                <Icon name="arrowRight" size={16} strokeWidth={2} />
              </Link>
            </div>
          </div>
        </div>

        <div className="grid items-start gap-4 lg:grid-cols-12">
          <div className="rounded-[18px] border border-soot/15 bg-white/60 lg:col-span-7" data-reveal>
            <div className="flex items-baseline justify-between gap-4 border-b border-soot/15 px-7 py-5">
              <h3 className="label text-soot">What a plan can include</h3>
              <span className="label text-slate">Priced per property</span>
            </div>
            <ul className="m-0 list-none p-0">
              {planInclusions.map((item, index) => (
                <li
                  key={item}
                  className="flex items-baseline gap-5 border-b border-dashed border-soot/15 px-7 py-4 text-[17px] leading-[1.45] text-soot last:border-0"
                >
                  <span className="label w-6 flex-none text-brick">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <ul className="m-0 grid list-none gap-4 p-0 lg:col-span-5">
            {planAudiences.map((audience, index) => (
              <li
                key={audience.title}
                className="flex flex-col gap-2 rounded-[18px] bg-paper-deep p-6"
                data-reveal
                style={{ "--i": index + 1 } as React.CSSProperties}
              >
                <h3 className="m-0 font-display text-xl font-bold text-soot">{audience.title}</h3>
                <p className="m-0 text-base leading-[1.55] text-slate">{audience.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
