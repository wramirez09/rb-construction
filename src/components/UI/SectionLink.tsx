"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import type { SectionId } from "@/data/site";

/**
 * Link to a section of the home page: an in-page anchor (#plans) on the home
 * page, /#plans everywhere else. "contact" is the footer, which is on every
 * page, so it always stays in-page.
 */
export function sectionHref(section: SectionId, isHome: boolean): string {
  return isHome || section === "contact" ? `#${section}` : `/#${section}`;
}

type SectionLinkProps = {
  section: SectionId;
  className?: string;
  children: ReactNode;
  onClick?: () => void;
  "aria-current"?: "page" | "true";
};

export function SectionLink({ section, children, ...rest }: SectionLinkProps) {
  const isHome = usePathname() === "/";
  const href = sectionHref(section, isHome);
  if (href.startsWith("#")) {
    return (
      <a href={href} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} {...rest}>
      {children}
    </Link>
  );
}
