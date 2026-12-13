"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef } from "react";
import { Icon } from "@/components/UI/Icon";
import { SectionLink } from "@/components/UI/SectionLink";
import { navItems } from "@/data/site";

type MobileMenuProps = {
  showEstimateLink: boolean;
  servicesCurrent: boolean;
};

/**
 * Menu shown at 1080px and below. A native <details> disclosure, so it works
 * before JavaScript loads; the effects below close it on link clicks, Escape,
 * clicks outside and route changes.
 */
export default function MobileMenu({ showEstimateLink, servicesCurrent }: MobileMenuProps) {
  const detailsRef = useRef<HTMLDetailsElement>(null);
  const pathname = usePathname();

  const close = useCallback(() => {
    const details = detailsRef.current;
    if (details?.open) details.open = false;
  }, []);

  useEffect(() => {
    close();
  }, [pathname, close]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const details = detailsRef.current;
      if (event.key === "Escape" && details?.open) {
        details.open = false;
        details.querySelector("summary")?.focus();
      }
    };
    const onPointerDown = (event: PointerEvent) => {
      const details = detailsRef.current;
      if (details?.open && !details.contains(event.target as Node)) {
        details.open = false;
      }
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, []);

  return (
    <details ref={detailsRef} className="mnav relative">
      <summary
        aria-label="Menu"
        className="flex h-[46px] w-[46px] items-center justify-center rounded-[10px] border border-white/[0.16]"
      >
        <Icon name="menu" size={20} className="text-ink" />
      </summary>
      <nav
        aria-label="Mobile"
        className="absolute right-0 top-[54px] z-20 flex w-[248px] flex-col rounded-[14px] border border-white/[0.12] bg-card p-2"
      >
        {navItems.map((item) => (
          <SectionLink
            key={item.section}
            section={item.section}
            onClick={close}
            aria-current={item.section === "services" && servicesCurrent ? "true" : undefined}
            className="flex min-h-[44px] items-center rounded-lg px-3 text-base text-ink no-underline"
          >
            {item.label}
          </SectionLink>
        ))}
        {showEstimateLink && (
          <Link
            href="/estimate"
            onClick={close}
            className="btn-red mt-1.5 flex min-h-[46px] items-center justify-center rounded-[10px] text-base font-semibold no-underline"
          >
            Free estimate
          </Link>
        )}
      </nav>
    </details>
  );
}
