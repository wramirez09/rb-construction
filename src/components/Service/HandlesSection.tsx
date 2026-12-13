import { Icon } from "@/components/UI/Icon";
import { SectionIntro } from "@/components/UI/SectionIntro";
import type { ServicePage } from "@/data/services";

/** "What we handle": the six kinds of work for this trade. */
export function HandlesSection({ handles }: { handles: ServicePage["handles"] }) {
  return (
    <section id="services" aria-labelledby="services-h">
      <div className="container-site flex flex-col gap-14 py-section">
        <SectionIntro
          eyebrow="What we handle"
          title={handles.title}
          titleId="services-h"
          aside={handles.intro}
        />
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(340px,100%),1fr))] gap-px overflow-hidden rounded-[18px] border border-white/[0.08] bg-white/[0.08]">
          {handles.items.map((item) => (
            <div key={item.title} className="flex flex-col gap-4 bg-ground px-8 py-9">
              <span className="icon-tile h-12 w-12 rounded-xl">
                <Icon name={item.icon} size={22} className="text-accent" />
              </span>
              <h3 className="m-0 text-[19px] font-semibold leading-[1.3] text-ink">{item.title}</h3>
              <p className="m-0 text-[15px] leading-[1.65] text-muted">{item.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
