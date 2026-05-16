import type { ReactNode } from "react";

export const StatusPill = ({ children }: { children: ReactNode }) => (
  <div className="border-border bg-subtle text-muted inline-flex items-center gap-2.5 rounded-full border px-3 py-1.5 font-mono text-xs">
    <span aria-hidden className="bg-accent animate-pulse-dot block h-[7px] w-[7px] rounded-full" />
    <span>{children}</span>
  </div>
);
