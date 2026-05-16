import clsx from "clsx";

type BrandProps = {
  label: string;
  direction?: "row" | "column";
  hideLabel?: boolean;
};

export const Brand = ({ label, direction = "row", hideLabel = false }: BrandProps) => (
  <a
    href="#hero"
    aria-label={label}
    className={clsx(
      "text-fg inline-flex font-semibold tracking-[-0.02em]",
      direction === "row" ? "items-center gap-2.5" : "flex-col items-start gap-4",
    )}
  >
    <span aria-hidden className="inline-flex items-center gap-2">
      <BrandMark />
      <span className="bg-border block h-3.5 w-px" />
      <span className="text-fg font-mono text-sm font-bold tracking-tight">AB</span>
    </span>
    {!hideLabel && <span>{label}</span>}
  </a>
);

const BrandMark = () => (
  <svg width={22} height={22} viewBox="0 0 64 64" strokeLinecap="round" aria-hidden="true">
    <line x1={12} y1={20} x2={38} y2={20} stroke="currentColor" strokeWidth={7} />
    <line x1={12} y1={32} x2={52} y2={32} stroke="currentColor" strokeWidth={7} />
    <line x1={12} y1={44} x2={28} y2={44} stroke="currentColor" strokeWidth={7} />
    <rect x={42} y={40} width={10} height={9} className="fill-accent" />
  </svg>
);
