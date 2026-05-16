import clsx from "clsx";

type BrandProps = {
  label: string;
  direction?: "row" | "column";
};

export const Brand = ({ label, direction = "row" }: BrandProps) => (
  <a
    href="#hero"
    aria-label={label}
    className={clsx(
      "text-fg inline-flex font-semibold tracking-[-0.02em]",
      direction === "row" ? "items-center gap-2.5" : "flex-col items-start gap-4",
    )}
  >
    <span
      aria-hidden
      className="bg-fg text-bg grid h-[22px] w-[22px] place-items-center rounded-[5px] font-mono text-[12px] font-bold"
    >
      AB
    </span>
    <span>{label}</span>
  </a>
);
