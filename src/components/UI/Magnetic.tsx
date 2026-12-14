"use client";

import { useRef, type ReactNode } from "react";

/**
 * Pulls its child a few pixels toward the pointer, for the primary CTA.
 * Only on devices with a fine pointer and when motion is allowed.
 */
export function Magnetic({ children, strength = 0.22 }: { children: ReactNode; strength?: number }) {
  const ref = useRef<HTMLSpanElement>(null);

  function onPointerMove(event: React.PointerEvent<HTMLSpanElement>) {
    const el = ref.current;
    if (!el || event.pointerType !== "mouse") return;
    if (!document.documentElement.classList.contains("motion")) return;
    const box = el.getBoundingClientRect();
    const x = (event.clientX - (box.left + box.width / 2)) * strength;
    const y = (event.clientY - (box.top + box.height / 2)) * strength;
    el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
  }

  function reset() {
    if (ref.current) ref.current.style.transform = "";
  }

  return (
    <span
      ref={ref}
      onPointerMove={onPointerMove}
      onPointerLeave={reset}
      className="magnetic inline-flex"
    >
      {children}
    </span>
  );
}
