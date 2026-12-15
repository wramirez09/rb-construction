"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Scroll reveals. Elements marked `data-reveal` start hidden only when the
 * `motion` class is on <html> (set before paint when the visitor hasn't asked
 * for reduced motion); this adds `is-in` as each one scrolls into view.
 * Stagger children with `style={{ "--i": n }}`. First-screen content uses
 * `data-reveal="load"` or `"clip-load"` instead: CSS animates those on load.
 */
export function RevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    root.classList.add("reveal-ready");
    const targets = Array.from(
      document.querySelectorAll<HTMLElement>('[data-reveal]:not(.is-in):not([data-reveal$="load"])'),
    );
    if (!root.classList.contains("motion") || !("IntersectionObserver" in window)) {
      targets.forEach((el) => el.classList.add("is-in"));
      return;
    }
    // A clip reveal starts fully clipped, and IntersectionObserver measures the
    // clipped area, so it would never fire. Watch its parent instead.
    const revealFor = new Map<Element, HTMLElement[]>();
    for (const el of targets) {
      const watched = el.dataset.reveal === "clip" && el.parentElement ? el.parentElement : el;
      revealFor.set(watched, [...(revealFor.get(watched) ?? []), el]);
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            revealFor.get(entry.target)?.forEach((el) => el.classList.add("is-in"));
            observer.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0 },
    );
    revealFor.forEach((_, watched) => observer.observe(watched));
    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
