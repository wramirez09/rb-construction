import Image from "next/image";
import { aboutStats } from "@/data/home";

export function AboutSection() {
  return (
    <section id="about" aria-labelledby="about-h">
      <div className="container-site flex flex-wrap items-center gap-x-20 gap-y-12 py-section">
        <div className="min-w-0 flex-[1_1_440px]">
          <Image
            src="/images/services/drywall-hero.jpg"
            alt="Crew member working on a ceiling from a ladder at a renovation site"
            width={1800}
            height={1200}
            className="block h-[clamp(300px,36vw,520px)] w-full rounded-[20px] object-cover object-[42%_50%]"
          />
        </div>
        <div className="flex min-w-0 flex-[1_1_480px] flex-col gap-4">
          <p className="eyebrow">About 1 Stop</p>
          <h2 id="about-h" className="heading-2">
            Building trust with expertise and personalized service.
          </h2>
          <p className="m-0 text-[17px] leading-[1.65] text-muted">
            We believe in delivering more than great construction and maintenance work. Every
            client gets a tailored experience built around the needs of their property.
          </p>
          <dl className="m-0 mt-4 grid grid-cols-[repeat(auto-fit,minmax(min(150px,100%),1fr))] gap-6 border-t border-white/10 pt-7">
            {aboutStats.map((stat) => (
              <div key={stat.label} className="flex flex-col-reverse gap-1.5">
                <dt className="text-sm leading-[1.4] text-muted">{stat.label}</dt>
                <dd className="m-0 font-display text-[44px] font-bold leading-none tracking-[-0.03em] text-ink">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
