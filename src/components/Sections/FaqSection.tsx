import { Icon } from "@/components/UI/Icon";
import { business } from "@/data/site";
import type { FaqItem } from "@/data/types";

type FaqSectionProps = {
  eyebrow: string;
  items: FaqItem[];
};

/** FAQ accordion; the first question starts open. */
export function FaqSection({ eyebrow, items }: FaqSectionProps) {
  return (
    <section id="faq" aria-labelledby="faq-h">
      <div className="container-site flex flex-wrap items-start gap-x-20 gap-y-12 py-section">
        <div className="flex min-w-0 max-w-[440px] flex-[1_1_380px] flex-col gap-4">
          <p className="eyebrow">{eyebrow}</p>
          <h2 id="faq-h" className="heading-2">
            Questions, answered.
          </h2>
          <p className="m-0 text-body text-muted">
            {"Don't see yours? Call "}
            <a href={business.phone.href} className="whitespace-nowrap font-semibold text-ink underline">
              {business.phone.display}
            </a>
            {" and we'll walk you through it."}
          </p>
        </div>
        <div className="min-w-0 flex-[999_1_560px] border-t border-white/10">
          {items.map((item, index) => (
            <details key={item.question} open={index === 0} className="group border-b border-white/10">
              <summary className="flex min-h-[72px] items-center justify-between gap-6 py-5 text-lg font-semibold leading-[1.3] text-ink hover:text-white">
                <span>{item.question}</span>
                <Icon
                  name="chevronDown"
                  size={20}
                  className="flex-none text-muted transition-transform duration-200 ease-[ease] group-open:rotate-180"
                />
              </summary>
              <p className="m-0 pb-6 pr-12 text-base leading-[1.7] text-muted">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
