import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/UI/Icon";
import { business } from "@/data/site";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <main className="flex flex-col leading-[normal]">
      <section aria-labelledby="not-found-h">
        <div className="container-site flex w-full flex-col gap-8 py-section">
          <div className="flex max-w-[640px] flex-col gap-5">
            <p className="eyebrow">Page not found</p>
            <h1 id="not-found-h" className="heading-1">
              {"We can't find that page."}
            </h1>
            <p className="m-0 text-lead text-muted">
              The link may be out of date. Start from the home page or call us at{" "}
              <a href={business.phone.href} className="whitespace-nowrap font-semibold text-ink underline">
                {business.phone.display}
              </a>
              .
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/"
              className="btn-red inline-flex h-[54px] items-center gap-2.5 rounded-[10px] px-6 text-base font-semibold no-underline"
            >
              Go to the home page
              <Icon name="arrowRight" size={18} strokeWidth={2} />
            </Link>
            <Link
              href="/estimate"
              className="btn-ghost inline-flex h-[54px] items-center gap-2.5 rounded-[10px] border-white/[0.18] px-[22px] text-base font-semibold no-underline"
            >
              Get a free estimate
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
