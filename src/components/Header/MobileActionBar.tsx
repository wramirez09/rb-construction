"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icon } from "@/components/UI/Icon";
import { business } from "@/data/site";

/**
 * Call and estimate buttons pinned to the bottom of the screen on phones,
 * so the two ways to convert are always one tap away.
 */
export function MobileActionBar() {
  const onEstimatePage = usePathname() === "/estimate";

  return (
    <>
      {/* Keeps the footer's last line clear of the bar. */}
      <div aria-hidden="true" className="h-[76px] sm:hidden" />
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-ground/95 px-3 pb-[max(10px,env(safe-area-inset-bottom))] pt-2.5 backdrop-blur sm:hidden">
        <div className="flex gap-2.5">
          <a
            href={business.phone.href}
            className="btn-ghost flex h-[50px] flex-1 items-center justify-center gap-2 rounded-[10px] text-[15px] font-semibold no-underline"
          >
            <Icon name="phone" size={18} className="text-accent" />
            Call now
          </a>
          {!onEstimatePage && (
            <Link
              href="/estimate"
              className="btn-red flex h-[50px] flex-[1.3] items-center justify-center gap-2 rounded-[10px] text-[15px] font-semibold no-underline"
            >
              Free estimate
              <Icon name="arrowRight" size={16} strokeWidth={2} />
            </Link>
          )}
        </div>
      </div>
    </>
  );
}
