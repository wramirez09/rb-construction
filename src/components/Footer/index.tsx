import Image from "next/image";
import Link from "next/link";
import { SectionLink } from "@/components/UI/SectionLink";
import { tradeHref } from "@/data/services";
import { business, getTrade, tradeListOrder } from "@/data/site";

const headingClass =
  "m-0 text-[13px] font-semibold uppercase leading-[1.2] tracking-[0.1em] text-faint";
const listClass =
  "m-0 flex list-none flex-col gap-2.5 p-0 text-[15px] leading-[1.5]";
const linkClass = "text-muted no-underline hover:text-white";

const Footer = () => {
  const { address, phone, email } = business;

  return (
    <footer
      id="contact"
      className="flex-[1_0_auto] border-t border-white/[0.06] bg-footer leading-[normal]"
    >
      <div className="container-site flex flex-col gap-14 pb-9 pt-[72px]">
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(220px,100%),1fr))] gap-x-12 gap-y-10">
          <div className="flex flex-col gap-[18px]">
            <Image
              src="/images/logo/1stop-logo-dark.svg"
              alt={business.name}
              width={96}
              height={52}
              className="block h-[52px] w-24"
            />
            <p className="m-0 max-w-[260px] text-[15px] leading-[1.6] text-muted">
              {business.tagline}
            </p>
            <p className="m-0 text-sm leading-[1.4] text-faint">
              {business.serviceArea}
            </p>
          </div>

          <div className="flex flex-col gap-[18px]">
            <h2 className={headingClass}>Services</h2>
            <ul className={listClass}>
              {tradeListOrder.map((slug) => (
                <li key={slug}>
                  <Link href={tradeHref(slug)} className={linkClass}>
                    {getTrade(slug).name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-[18px]">
            <h2 className={headingClass}>Company</h2>
            <ul className={listClass}>
              <li>
                <SectionLink section="plans" className={linkClass}>
                  Maintenance plans
                </SectionLink>
              </li>
              <li>
                <SectionLink section="about" className={linkClass}>
                  About
                </SectionLink>
              </li>
              <li>
                <SectionLink section="faq" className={linkClass}>
                  FAQ
                </SectionLink>
              </li>
              <li>
                <Link href="/estimate" className={linkClass}>
                  Free estimate
                </Link>
              </li>
            </ul>
          </div>

          <div className="flex flex-col gap-[18px]">
            <h2 className={headingClass}>Contact</h2>
            <address className="flex flex-col gap-2.5 text-[15px] not-italic leading-[1.6] text-muted">
              <span>
                {address.street && (
                  <>
                    {address.street}
                    <br />
                  </>
                )}
                {address.city}, {address.region} {address.postalCode}
              </span>
              <a
                href={phone.href}
                className="font-semibold text-ink no-underline hover:text-white"
              >
                {phone.display}
              </a>
              <a
                href={`mailto:${email}`}
                className="text-[14px] text-muted no-underline hover:text-white"
              >
                {/* Break only after the @ if the column is too narrow for one line. */}
                {email.split("@")[0]}@<wbr />
                {email.split("@")[1]}
              </a>
            </address>
          </div>
        </div>

        <div className="flex flex-wrap justify-between gap-x-6 gap-y-3 border-t border-white/[0.08] pt-7 text-sm leading-[1.4] text-faint">
          <span>
            © {new Date().getFullYear()} {business.name}
          </span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
