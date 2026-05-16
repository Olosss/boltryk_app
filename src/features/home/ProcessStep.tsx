"use client";
import { useEffect, useRef, useState } from "react";

type ProcessStepProps = {
  target: number;
  title: string;
  description: string;
};

const formatStep = (n: number) => `0${n}`;

export const ProcessStep = ({ target, title, description }: ProcessStepProps) => {
  const [display, setDisplay] = useState("00");
  const ref = useRef<HTMLLIElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        io.disconnect();
        if (reducedMotion) {
          setDisplay(formatStep(target));
          return;
        }
        const duration = 500 + target * 120;
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - t, 3);
          const v = Math.floor(eased * target);
          setDisplay(formatStep(v));
          if (t < 1) raf = requestAnimationFrame(tick);
          else setDisplay(formatStep(target));
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.6 },
    );
    io.observe(el);

    return () => {
      io.disconnect();
      if (raf) cancelAnimationFrame(raf);
    };
  }, [target]);

  return (
    <li
      ref={ref}
      className="border-border rounded-[14px] border p-6 transition-[border-color,transform] duration-[250ms] hover:-translate-y-0.5 hover:border-[color-mix(in_oklab,var(--color-fg)_30%,var(--color-border))]"
    >
      <span className="text-muted mb-6 block w-[2ch] font-mono text-xs tracking-[0.06em]">
        {display}
      </span>
      <h3 className="tracking-tightish text-fg mb-2 text-[17px] font-medium">{title}</h3>
      <p className="text-muted m-0 text-sm">{description}</p>
    </li>
  );
};
