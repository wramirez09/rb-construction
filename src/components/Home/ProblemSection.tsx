import Link from "next/link";
import { Icon } from "@/components/UI/Icon";
import { comparison } from "@/data/home";

/** "The usual way" vs "With 1 Stop": the problem, then the answer. Light section. */
export function ProblemSection() {
  return (
    <section aria-labelledby="problem-h" className="paper">
      <div className="container-site grid gap-x-16 gap-y-12 py-section lg:grid-cols-12">
        <div className="flex flex-col gap-6 lg:col-span-5">
          <p className="label text-brick" data-reveal>
            The usual way
          </p>
          <h2
            id="problem-h"
            className="condensed m-0 font-display text-[clamp(40px,4.6vw,72px)] font-extrabold uppercase leading-[0.95] text-soot text-balance"
            data-reveal
          >
            Three trades. Three contractors. Three schedules.
          </h2>
          <p className="m-0 max-w-[46ch] text-lead text-slate" data-reveal>
            Most property work isn&apos;t one job. A bathroom touches tile, plumbing fixtures,
            electrical and paint. Hire it out piece by piece and you become the project manager.
          </p>
        </div>

        <div className="grid items-start gap-4 sm:grid-cols-2 lg:col-span-7 lg:pt-10">
          <div
            className="flex flex-col gap-5 rounded-[18px] border border-soot/10 bg-paper-deep p-7"
            data-reveal
            style={{ "--i": 1 } as React.CSSProperties}
          >
            <h3 className="label text-slate">Hiring it out piece by piece</h3>
            <ul className="m-0 flex list-none flex-col gap-4 p-0">
              {comparison.usual.map((item) => (
                <li key={item} className="flex items-start gap-3 text-base leading-[1.5] text-slate">
                  <Icon name="x" size={18} strokeWidth={2} className="mt-[3px] flex-none text-slate/70" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div
            className="flex flex-col gap-5 rounded-[18px] bg-soot p-7 text-ink shadow-[0_30px_60px_-35px_rgb(20_23_28/0.7)]"
            data-reveal
            style={{ "--i": 2 } as React.CSSProperties}
          >
            <h3 className="label text-accent">With 1 Stop</h3>
            <ul className="m-0 flex list-none flex-col gap-4 p-0">
              {comparison.oneStop.map((item) => (
                <li key={item} className="flex items-start gap-3 text-base font-medium leading-[1.5]">
                  <Icon name="check" size={18} strokeWidth={2.4} className="mt-[3px] flex-none text-accent" />
                  {item}
                </li>
              ))}
            </ul>
            <Link
              href="/estimate"
              className="mt-auto inline-flex min-h-[44px] items-center gap-2 pt-2 text-[15px] font-semibold text-ink no-underline hover:text-white"
            >
              Send us your list
              <Icon name="arrowRight" size={16} strokeWidth={2} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
