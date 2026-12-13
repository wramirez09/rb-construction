import { Icon } from "@/components/UI/Icon";
import { whyItems } from "@/data/home";

export function WhySection() {
  return (
    <section aria-labelledby="why-h" className="border-b border-white/[0.06] bg-band">
      <div className="container-site flex flex-col gap-9 py-[clamp(56px,6vw,80px)]">
        <h2 id="why-h" className="eyebrow">
          Why 1 Stop
        </h2>
        <ul className="m-0 grid list-none grid-cols-1 gap-x-10 sm:grid-cols-2 xl:grid-cols-4 gap-y-8 p-0">
          {whyItems.map((item) => (
            <li key={item.title} className="flex flex-col gap-3.5">
              <span className="icon-tile h-11 w-11 rounded-[11px]">
                <Icon name={item.icon} size={20} className="text-accent" />
              </span>
              <h3 className="m-0 text-lg font-semibold leading-[1.3] text-ink">{item.title}</h3>
              <p className="m-0 text-[15px] leading-[1.6] text-muted">{item.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
