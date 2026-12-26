"use client";
import { useEffect, useRef, type ReactNode } from "react";

export function AutoScrollRow({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0, last = 0, pos = el.scrollLeft, dir = 1, pausedUntil = 0;
    const pause = () => { pausedUntil = performance.now() + 3000; };
    const step = (time: number) => {
      const passed = last ? Math.min(time - last, 50) : 0;
      last = time;
      const max = el.scrollWidth - el.clientWidth;
      if (time < pausedUntil || max <= 0) {
        pos = el.scrollLeft;
      } else {
        pos += dir * passed * 0.03; // speed
        if (pos >= max) { pos = max; dir = -1; }
        if (pos <= 0) { pos = 0; dir = 1; }
        el.scrollLeft = pos;
      }
      frame = requestAnimationFrame(step);
    };
    const events = ["pointerdown", "pointermove", "touchstart", "touchmove", "touchend", "wheel", "focusin"];
    events.forEach((e) => el.addEventListener(e, pause, { passive: true }));
    frame = requestAnimationFrame(step);
    return () => {
      cancelAnimationFrame(frame);
      events.forEach((e) => el.removeEventListener(e, pause));
    };
  }, []);

  return <ul ref={ref} className={className}>{children}</ul>;
}
