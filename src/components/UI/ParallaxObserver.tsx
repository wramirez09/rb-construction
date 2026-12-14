"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Scroll parallax. An element marked `data-parallax="0.12"` moves at that
 * fraction of its distance from the middle of the screen, so photos drift a
 * little slower than the page. Put it on a wrapper that is taller than its
 * clipped parent (for example `-inset-y-[10%]`); movement is capped at that
 * overhang, so no edge ever shows.
 * Off when the visitor asks for reduced motion (no `motion` class on <html>).
 */
export function ParallaxObserver() {
  const pathname = usePathname();

  useEffect(() => {
    if (!document.documentElement.classList.contains("motion")) return;
    const items = Array.from(document.querySelectorAll<HTMLElement>("[data-parallax]"));
    if (items.length === 0) return;

    const visible = new Set<HTMLElement>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) visible.add(e.target as HTMLElement);
          else visible.delete(e.target as HTMLElement);
        }
        schedule();
      },
      { rootMargin: "20% 0px" },
    );
    items.forEach((el) => io.observe(el));

    let frame = 0;
    function update() {
      frame = 0;
      const mid = window.innerHeight / 2;
      visible.forEach((el) => {
        const speed = Number(el.dataset.parallax) || 0.1;
        const box = el.getBoundingClientRect();
        // Never move further than the wrapper's overhang, so no edge shows.
        const room = Math.max(0, (box.height - (el.parentElement?.clientHeight ?? box.height)) / 2);
        const raw = (box.top + box.height / 2 - mid) * -speed;
        const offset = Math.max(-room, Math.min(room, raw));
        el.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
      });
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    schedule();
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      items.forEach((el) => (el.style.transform = ""));
    };
  }, [pathname]);

  return null;
}
