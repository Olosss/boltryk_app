"use client";
import clsx from "clsx";
import { useEffect, useRef, useState } from "react";

type SectionNumberProps = {
  number: string;
  label: string;
  className?: string;
};

const CHARSET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*";
const SCRAMBLE_MS = 550;
const ALPHANUMERIC = /[A-Za-z0-9]/;

export const SectionNumber = ({ number, label, className }: SectionNumberProps) => {
  const finalText = `${number} / ${label}`;
  const [text, setText] = useState(finalText);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;

    const scramble = () => {
      const start = performance.now();
      const chars = Array.from(finalText);
      const tick = (now: number) => {
        const t = Math.min(1, (now - start) / SCRAMBLE_MS);
        const revealed = Math.floor(t * chars.length);
        const out = chars
          .map((c, i) => {
            if (i < revealed || !ALPHANUMERIC.test(c)) return c;
            return CHARSET[Math.floor(Math.random() * CHARSET.length)] ?? c;
          })
          .join("");
        setText(out);
        if (t < 1) raf = requestAnimationFrame(tick);
        else setText(finalText);
      };
      raf = requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          scramble();
          io.disconnect();
        }
      },
      { threshold: 0.8 },
    );
    io.observe(el);

    return () => {
      io.disconnect();
      if (raf) cancelAnimationFrame(raf);
    };
  }, [finalText]);

  return (
    <div
      className={clsx(
        "text-muted flex items-center gap-2.5 font-mono text-xs tracking-[0.08em]",
        className,
      )}
    >
      <span aria-hidden className="bg-accent block h-1.5 w-1.5 rounded-full" />
      <span ref={ref}>{text}</span>
    </div>
  );
};
