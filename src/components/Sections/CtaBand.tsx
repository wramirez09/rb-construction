import Link from "next/link";
import { Icon } from "@/components/UI/Icon";
import { business } from "@/data/site";

type CtaBandProps = {
  title: string;
  body: string;
  /** Where "Request an estimate" goes; service pages pre-select their trade. */
  estimateHref?: string;
};

/** Red call-to-action band above the footer. */
export function CtaBand({ title, body, estimateHref = "/estimate" }: CtaBandProps) {
  return (
    <section aria-labelledby="cta-h" className="cta-band bg-brand">
      <div className="container-site flex flex-wrap items-center justify-between gap-x-16 gap-y-8 py-[clamp(64px,7vw,96px)]">
        <div className="flex min-w-0 max-w-[680px] flex-[1_1_520px] flex-col gap-4">
          <h2 id="cta-h" className="m-0 font-display text-h2-cta font-bold text-white text-balance">
            {title}
          </h2>
          <p className="m-0 text-lg leading-[1.6] text-white">{body}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            href={estimateHref}
            className="btn-white inline-flex h-[54px] items-center gap-2.5 rounded-[10px] px-[26px] text-base font-semibold no-underline"
          >
            Request an estimate
            <Icon name="arrowRight" size={18} strokeWidth={2} />
          </Link>
          <a
            href={business.phone.href}
            className="btn-onred inline-flex h-[54px] items-center gap-2.5 rounded-[10px] px-[22px] text-base font-semibold no-underline"
          >
            <Icon name="phone" size={18} />
            {business.phone.display}
          </a>
        </div>
      </div>
    </section>
  );
}
