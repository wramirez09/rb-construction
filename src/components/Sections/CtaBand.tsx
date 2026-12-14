import Link from "next/link";
import { Icon } from "@/components/UI/Icon";
import { Magnetic } from "@/components/UI/Magnetic";
import { business } from "@/data/site";

type CtaBandProps = {
  title: string;
  body: string;
  /** Where "Request an estimate" goes; service pages pre-select their trade. */
  estimateHref?: string;
};

/** Red call-to-action band above the footer, with the phone number set large. */
export function CtaBand({ title, body, estimateHref = "/estimate" }: CtaBandProps) {
  return (
    <section aria-labelledby="cta-h" className="cta-band relative overflow-hidden bg-brand">
      {/* Faint ruled lines, like a job sheet. Decorative. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.12] [background-image:repeating-linear-gradient(0deg,#fff_0,#fff_1px,transparent_1px,transparent_56px)]"
      />
      <div className="container-site relative grid items-end gap-x-16 gap-y-10 py-[clamp(72px,9vw,128px)] lg:grid-cols-12">
        <div className="flex flex-col gap-5 lg:col-span-7">
          <h2
            id="cta-h"
            className="condensed m-0 font-display text-display-2 font-extrabold uppercase text-white text-balance"
            data-reveal
          >
            {title}
          </h2>
          <p className="m-0 max-w-[52ch] text-lg leading-[1.6] text-white" data-reveal>
            {body}
          </p>
        </div>
        <div className="flex flex-col gap-5 lg:col-span-5" data-reveal>
          <a
            href={business.phone.href}
            className="condensed font-display text-[clamp(44px,5.4vw,76px)] font-extrabold leading-none tracking-[-0.01em] text-white no-underline hover:underline"
          >
            <span className="sr-only">Call </span>
            {business.phone.display}
          </a>
          <div className="flex flex-wrap gap-3">
            <Magnetic>
              <Link
                href={estimateHref}
                className="btn-white inline-flex h-[56px] items-center gap-2.5 rounded-[10px] px-[26px] text-base font-semibold no-underline"
              >
                Request a free estimate
                <Icon name="arrowRight" size={18} strokeWidth={2} />
              </Link>
            </Magnetic>
          </div>
        </div>
      </div>
    </section>
  );
}
