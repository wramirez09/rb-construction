import Image from "next/image";
import { Icon } from "@/components/UI/Icon";
import { aboutStats, serviceTowns } from "@/data/home";
import { business } from "@/data/site";

/** About + service area: who 1 Stop is and where they work (local trust and local search). */
export function AreaSection() {
  const { address } = business;
  const fullAddress = [
    address.street,
    `${address.city}, ${address.region} ${address.postalCode}`,
  ]
    .filter(Boolean)
    .join(", ");
  const mapsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${business.name}, ${fullAddress}`,
  )}`;

  return (
    <section id="about" aria-labelledby="about-h" className="bg-ground">
      <div className="container-site grid items-center gap-x-16 gap-y-12 py-section lg:grid-cols-12">
        <div className="relative lg:col-span-6" data-reveal="clip">
          <div className="h-[clamp(320px,40vw,560px)] overflow-hidden rounded-[20px]">
            <div data-parallax="0.1" className="-my-[8%] h-[116%]">
              <Image
                src="/images/services/carpentry-hero.jpg"
                alt="Carpenter marking a cut line on a board with a pencil"
                width={1800}
                height={1200}
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="block h-full w-full object-cover object-[70%_30%]"
              />
            </div>
          </div>
          <div className="absolute bottom-5 left-5 right-5 flex flex-wrap items-center justify-between gap-3 rounded-[14px] border border-white/10 bg-ground/90 px-5 py-4 backdrop-blur">
            <span className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="h-2.5 w-2.5 rounded-full bg-brand"
              />
              <span className="text-sm font-semibold text-ink">
                {address.city}, {address.region}
              </span>
            </span>
            <span className="label text-muted">Greater Chicagoland</span>
          </div>
        </div>

        <div className="flex flex-col gap-6 lg:col-span-6">
          <p className="label text-accent" data-reveal>
            About 1 Stop
          </p>
          <h2
            id="about-h"
            className="condensed m-0 font-display text-display-2 font-extrabold uppercase text-ink text-balance"
            data-reveal
          >
            Based in Wauconda. Working across Chicagoland.
          </h2>
          <p className="m-0 max-w-[56ch] text-lead text-muted" data-reveal>
            From our base in Wauconda, we build, repair and maintain homes,
            rental properties and businesses across Cook, Lake and McHenry
            counties. {business.yearsOfExperience} years in the trades means
            we&apos;ve seen most problems before, and you know what the fix
            costs before we start.
          </p>

          {serviceTowns.length > 0 && (
            <div className="flex flex-col gap-3" data-reveal>
              <h3 className="label text-faint">Where we work</h3>
              <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
                {serviceTowns.map((town) => (
                  <li
                    key={town}
                    className="rounded-full border border-white/15 px-3.5 py-1.5 text-sm text-trade"
                  >
                    {town}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <dl
            className="m-0 mt-2 grid grid-cols-3 gap-6 border-t border-white/10 pt-7"
            data-reveal
          >
            {aboutStats.map((stat) => (
              <div key={stat.label} className="flex flex-col-reverse gap-1.5">
                <dt className="text-sm leading-[1.4] text-muted">
                  {stat.label}
                </dt>
                <dd className="condensed m-0 font-display text-[clamp(40px,4.4vw,60px)] font-extrabold leading-none text-ink">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>

          <a
            href={mapsHref}
            className="inline-flex min-h-[44px] items-center gap-2 self-start text-[15px] font-semibold text-ink no-underline hover:text-white"
            rel="noopener"
            target="_blank"
          >
            {fullAddress}
            <Icon name="arrowRight" size={16} strokeWidth={2} />
            <span className="sr-only">(opens Google Maps in a new tab)</span>
          </a>
        </div>
      </div>
    </section>
  );
}
