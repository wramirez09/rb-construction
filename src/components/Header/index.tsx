"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icon } from "@/components/UI/Icon";
import { SectionLink } from "@/components/UI/SectionLink";
import { business, navItems } from "@/data/site";
import MobileMenu from "./MobileMenu";

const Header = () => {
  const pathname = usePathname() ?? "/";
  const onServicePage = pathname.startsWith("/services/");
  const onEstimatePage = pathname === "/estimate";

  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.08] bg-ground/85 leading-[normal] backdrop-blur-md">
      <div className="container-site flex min-h-[76px] items-center justify-between gap-6">
        <Link
          href="/"
          aria-label={`${business.name}, home`}
          className="flex flex-none items-center"
        >
          <Image
            src="/images/logo/1stop-logo-dark.svg"
            alt={business.name}
            width={96}
            height={52}
            priority
            className="block h-[52px] w-[96px]"
          />
        </Link>

        <nav aria-label="Main" className="dnav flex items-center gap-9 text-[15px] font-medium">
          {navItems.map((item) => {
            const current = item.section === "services" && onServicePage;
            return (
              <SectionLink
                key={item.section}
                section={item.section}
                aria-current={current ? "true" : undefined}
                className={`nav-link inline-flex min-h-[44px] items-center no-underline hover:text-white ${
                  current ? "text-ink" : "text-muted"
                }`}
              >
                {item.label}
              </SectionLink>
            );
          })}
        </nav>

        <div className="flex flex-none items-center gap-3">
          <a
            href={business.phone.href}
            aria-label={`Call ${business.phone.display}`}
            className="btn-ghost inline-flex h-[46px] min-w-[46px] items-center justify-center gap-2.5 whitespace-nowrap rounded-[10px] px-3.5 text-[15px] font-semibold no-underline"
          >
            <Icon name="phone" size={18} className="text-accent" />
            <span className="hide-sm">{business.phone.display}</span>
          </a>
          <Link
            href="/estimate"
            aria-current={onEstimatePage ? "page" : undefined}
            className="btn-red hide-sm inline-flex h-[46px] items-center whitespace-nowrap rounded-[10px] px-5 text-[15px] font-semibold no-underline"
          >
            Free estimate
          </Link>
          <MobileMenu
            showEstimateLink={!onEstimatePage}
            servicesCurrent={onServicePage}
          />
        </div>
      </div>
    </header>
  );
};

export default Header;
