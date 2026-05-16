"use client";
import { useEffect, useRef } from "react";

type Rgb = { r: number; g: number; b: number };

const hexToRgb = (raw: string): Rgb => {
  let h = raw.replace("#", "").trim();
  if (h.length === 3)
    h = h
      .split("")
      .map((c) => c + c)
      .join("");
  return {
    r: parseInt(h.slice(0, 2), 16) || 0,
    g: parseInt(h.slice(2, 4), 16) || 0,
    b: parseInt(h.slice(4, 6), 16) || 0,
  };
};

const readThemeColors = (): { fg: Rgb; ac: Rgb } => {
  const cs = getComputedStyle(document.documentElement);
  const fg = cs.getPropertyValue("--color-fg").trim() || "#fafafa";
  const ac = cs.getPropertyValue("--color-accent").trim() || "#a3e635";
  return { fg: hexToRgb(fg), ac: hexToRgb(ac) };
};

export const HeroBackdrop = () => {
  const rootRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const spotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current?.parentElement;
    const canvas = canvasRef.current;
    const spot = spotRef.current;
    if (!root || !canvas || !spot) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    let dots: Array<{ x: number; y: number; glint: boolean; phase: number }> = [];
    const target = { x: -9999, y: -9999, active: false };
    const cursor = { x: -9999, y: -9999 };
    let raf = 0;
    let colors = readThemeColors();

    const build = () => {
      const r = root.getBoundingClientRect();
      canvas.width = Math.floor(r.width * dpr);
      canvas.height = Math.floor(r.height * dpr);
      canvas.style.width = `${r.width}px`;
      canvas.style.height = `${r.height}px`;
      const gap = 26;
      dots = [];
      for (let y = gap; y < r.height - gap; y += gap) {
        for (let x = gap; x < r.width - gap; x += gap) {
          dots.push({
            x,
            y,
            glint: Math.random() < 0.03,
            phase: Math.random() * Math.PI * 2,
          });
        }
      }
    };

    const draw = (t: number) => {
      target.x += (cursor.x - target.x) * 0.18;
      target.y += (cursor.y - target.y) * 0.18;
      const { fg, ac } = colors;
      const baseA = 0.16;
      const maxDist = 170;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const d of dots) {
        const dx = d.x - target.x;
        const dy = d.y - target.y;
        const dist = Math.hypot(dx, dy);
        const proxim = target.active ? Math.max(0, 1 - dist / maxDist) : 0;
        const breath = prefersReducedMotion ? 0 : (Math.sin(t * 0.0008 + d.phase) + 1) * 0.5 * 0.08;
        const radius = 0.9 + proxim * 2.6;
        const alpha = Math.min(1, baseA + proxim * 0.75 + breath * 0.3);
        const useAccent = d.glint && proxim > 0.04;
        const c = useAccent ? ac : fg;
        ctx.beginPath();
        ctx.arc(d.x * dpr, d.y * dpr, radius * dpr, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${c.r},${c.g},${c.b},${alpha})`;
        ctx.fill();
        if (useAccent && proxim > 0.4) {
          ctx.beginPath();
          ctx.arc(d.x * dpr, d.y * dpr, (radius + 6) * dpr, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${ac.r},${ac.g},${ac.b},${proxim * 0.18})`;
          ctx.fill();
        }
      }
      raf = requestAnimationFrame(draw);
    };

    const start = () => {
      if (!raf) raf = requestAnimationFrame(draw);
    };
    const stop = () => {
      if (raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      const r = root.getBoundingClientRect();
      const mx = e.clientX - r.left;
      const my = e.clientY - r.top;
      cursor.x = mx;
      cursor.y = my;
      target.active = true;
      spot.style.setProperty("--mx", `${(mx / r.width) * 100}%`);
      spot.style.setProperty("--my", `${(my / r.height) * 100}%`);
    };
    const handleMouseLeave = () => {
      target.active = false;
      cursor.x = -9999;
      cursor.y = -9999;
    };
    const handleResize = () => build();

    root.addEventListener("mousemove", handleMouseMove);
    root.addEventListener("mouseleave", handleMouseLeave);
    window.addEventListener("resize", handleResize, { passive: true });

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) start();
        else stop();
      },
      { rootMargin: "100px" },
    );
    io.observe(root);

    const themeObserver = new MutationObserver(() => {
      colors = readThemeColors();
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    build();
    start();

    return () => {
      stop();
      root.removeEventListener("mousemove", handleMouseMove);
      root.removeEventListener("mouseleave", handleMouseLeave);
      window.removeEventListener("resize", handleResize);
      io.disconnect();
      themeObserver.disconnect();
    };
  }, []);

  return (
    <div ref={rootRef} aria-hidden className="pointer-events-none absolute inset-0">
      <canvas ref={canvasRef} className="mask-fade-radial absolute inset-0 h-full w-full" />
      <div
        className="animate-drift pointer-events-none absolute h-[600px] w-[600px] rounded-full blur-[40px]"
        style={{
          left: "50%",
          top: "280px",
          background:
            "radial-gradient(circle, color-mix(in oklab, var(--color-accent) 10%, transparent) 0%, transparent 60%)",
        }}
      />
      <div
        ref={spotRef}
        className="pointer-events-none absolute inset-0 transition-[background] duration-[80ms] ease-linear"
        style={{
          background:
            "radial-gradient(240px circle at var(--mx, 50%) var(--my, 30%), color-mix(in oklab, var(--color-accent) 8%, transparent), transparent 70%)",
        }}
      />
    </div>
  );
};
