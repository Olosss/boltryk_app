"use client";
import { useEffect, useRef, type ReactNode } from "react";

export const AboutRail = ({ children }: { children: ReactNode }) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let raf = 0;

    const update = () => {
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const startY = vh * 0.75;
      const endY = vh * 0.3;
      const traveled = startY - r.top;
      const total = r.height + (startY - endY);
      const p = Math.max(0, Math.min(1, traveled / total));
      el.style.setProperty("--rail", `${(p * 100).toFixed(2)}%`);
      raf = 0;
    };

    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);

    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={ref} className="relative">
      <span
        aria-hidden
        className="absolute top-1.5 bottom-1.5 -left-7 hidden w-0.5 min-[880px]:block"
        style={{
          background:
            "linear-gradient(to bottom, var(--color-accent) 0%, var(--color-accent) var(--rail, 0%), var(--color-border) var(--rail, 0%), var(--color-border) 100%)",
        }}
      />
      {children}
    </div>
  );
};
