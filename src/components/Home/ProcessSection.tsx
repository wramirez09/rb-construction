import Link from "next/link";
import { Icon } from "@/components/UI/Icon";
import { processSteps } from "@/data/home";
import { business } from "@/data/site";

/**
 * "How it works". On wide screens the heading and CTA stay pinned while the
 * four steps scroll past, so the button is in view at every step.
 */
export function ProcessSection() {
  return (
    <section aria-labelledby="process-h" className="border-y border-white/[0.06] bg-band">
      <div className="container-site grid gap-x-16 gap-y-12 py-section lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="flex flex-col gap-6 lg:sticky lg:top-[120px]">
            <p className="label text-accent">How it works</p>
            <h2
              id="process-h"
              className="condensed m-0 font-display text-display-2 font-extrabold uppercase text-ink text-balance"
            >
              From first call to finished job.
            </h2>
            <p className="m-0 max-w-[42ch] text-lead text-muted">
              Four steps, and you know the price before anything starts.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/estimate"
                className="btn-red inline-flex h-[54px] items-center gap-2.5 rounded-[10px] px-6 text-base font-semibold no-underline"
              >
                Start with step one
                <Icon name="arrowRight" size={18} strokeWidth={2} />
              </Link>
              <a
                href={business.phone.href}
                className="btn-ghost inline-flex h-[54px] items-center gap-2.5 rounded-[10px] px-5 text-base font-semibold no-underline"
              >
                <Icon name="phone" size={18} className="text-accent" />
                {business.phone.display}
              </a>
            </div>
          </div>
        </div>

        <ol className="m-0 flex list-none flex-col p-0 lg:col-span-7">
          {processSteps.map((step, index) => (
            <li
              key={step.title}
              className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-3 border-t border-white/10 py-[clamp(28px,4vw,48px)] last:border-b"
              data-reveal
            >
              <span
                aria-hidden="true"
                className="condensed w-[1.15em] font-display text-[clamp(56px,7vw,96px)] font-extrabold leading-[0.8] text-brand"
              >
                {String(index + 1).padStart(2, "0")}
              </span>
              <div className="flex flex-col gap-3 pt-1">
                <h3 className="m-0 font-display text-[clamp(22px,2.2vw,28px)] font-bold leading-[1.2] text-ink">
                  <span className="sr-only">Step {index + 1}: </span>
                  {step.title}
                </h3>
                <p className="m-0 max-w-[52ch] text-body text-muted">{step.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
