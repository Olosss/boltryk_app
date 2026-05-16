import type { StackEntry } from "@/content/stack";

export const StackTile = ({ glyph, name, category }: StackEntry) => (
  <li className="border-border bg-bg ease-out-quart after:text-accent hover:bg-subtle relative rounded-[12px] border px-[18px] py-[22px] transition-[transform,background,border-color] duration-[250ms] after:absolute after:top-2 after:right-3 after:text-[22px] after:leading-none after:opacity-0 after:transition-opacity after:duration-200 after:content-['·'] hover:-translate-y-0.5 hover:border-[color-mix(in_oklab,var(--color-fg)_40%,var(--color-border))] hover:after:opacity-100">
    <div
      aria-hidden
      className="border-border text-fg mb-[14px] grid h-7 w-7 place-items-center rounded-[6px] border font-mono text-[13px] font-medium"
    >
      {glyph}
    </div>
    <div className="tracking-tightish text-fg text-[15px] font-medium">{name}</div>
    <div className="text-muted mt-1 font-mono text-[11px] tracking-[0.05em] uppercase">
      {category}
    </div>
  </li>
);
