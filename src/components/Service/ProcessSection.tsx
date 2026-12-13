import type { ServicePage } from "@/data/services";

/** "How it works": numbered steps. */
export function ProcessSection({ process }: { process: ServicePage["process"] }) {
  return (
    <section
      aria-labelledby="process-h"
      className="border-y border-white/[0.06] bg-band"
    >
      <div className="container-site flex flex-col gap-14 py-section">
        <div className="flex max-w-[680px] flex-col gap-4">
          <p className="eyebrow">How it works</p>
          <h2 id="process-h" className="heading-2">
            {process.title}
          </h2>
        </div>
        <ol className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] gap-8 p-0">
          {process.steps.map((step, index) => (
            <li
              key={step.title}
              className="flex flex-col gap-3.5 border-t border-white/[0.14] pt-7"
            >
              <span className="font-display text-[15px] font-semibold leading-[1.2] tracking-[0.04em] text-accent">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="m-0 text-xl font-semibold leading-[1.3] text-ink">{step.title}</h3>
              <p className="m-0 text-body text-muted">{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
