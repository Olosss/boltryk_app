import type { ReactNode } from "react";

import { TiltCard } from "@/components/ui/TiltCard";

type AreaCardProps = {
  metric: string;
  category: string;
  stage: string;
  title: string;
  description: string;
  tags: readonly string[];
  svg: ReactNode;
};

export const AreaCard = ({
  metric,
  category,
  stage,
  title,
  description,
  tags,
  svg,
}: AreaCardProps) => (
  <TiltCard className="group border-border bg-bg ease-out-quart relative flex min-h-[360px] cursor-default flex-col gap-3.5 rounded-[14px] border p-7 transition-[transform,border-color,background] duration-[250ms] hover:-translate-y-[3px] hover:border-[color-mix(in_oklab,var(--color-fg)_30%,var(--color-border))]">
    <span
      aria-hidden
      className="bg-accent ease-out-quart pointer-events-none absolute top-3.5 right-3.5 z-[2] -translate-y-1.5 scale-[0.92] rounded-md px-2 py-1 font-mono text-[11px] text-[#0a0a0a] opacity-0 transition-[opacity,transform] duration-[360ms] group-hover:translate-y-0 group-hover:scale-100 group-hover:opacity-100"
    >
      {metric}
    </span>
    <div className="border-border bg-subtle before:ease-out-quart relative flex h-[180px] items-center justify-center overflow-hidden rounded-[10px] border before:absolute before:inset-0 before:z-[1] before:-translate-x-[110%] before:transition-transform before:duration-[850ms] before:content-[''] before:[background:linear-gradient(115deg,transparent_30%,color-mix(in_oklab,var(--color-accent)_32%,transparent)_50%,transparent_70%)] group-hover:before:translate-x-[110%] after:absolute after:inset-0 after:content-[''] after:[background:linear-gradient(180deg,transparent_60%,var(--color-bg))]">
      {svg}
    </div>
    <div className="text-muted flex justify-between font-mono text-xs tracking-[0.04em] uppercase">
      <span>{category}</span>
      <span>{stage}</span>
    </div>
    <h3 className="text-fg text-[20px] font-medium tracking-[-0.015em]">{title}</h3>
    <p className="text-muted m-0 text-sm">{description}</p>
    <ul className="mt-auto flex flex-wrap gap-1.5">
      {tags.map((tag) => (
        <li
          key={tag}
          className="border-border text-muted rounded-full border px-2 py-[3px] font-mono text-[11px]"
        >
          {tag}
        </li>
      ))}
    </ul>
  </TiltCard>
);
