import clsx from "clsx";
import type { ReactNode } from "react";

type ButtonProps = {
  href: string;
  variant?: "primary" | "ghost";
  showArrow?: boolean;
  children: ReactNode;
  className?: string;
};

export const Button = ({
  href,
  variant = "primary",
  showArrow = false,
  children,
  className,
}: ButtonProps) => (
  <a
    href={href}
    className={clsx(
      "group tracking-tightish inline-flex h-11 cursor-pointer items-center gap-2 rounded-[10px] border border-transparent px-[18px] text-sm font-medium transition-[transform,background,border-color,color] duration-200",
      variant === "primary" &&
        "bg-fg text-bg hover:bg-[color-mix(in_oklab,var(--color-fg)_88%,var(--color-accent))]",
      variant === "ghost" && "border-border text-fg hover:border-fg hover:bg-subtle",
      className,
    )}
  >
    {children}
    {showArrow && <ArrowIcon />}
  </a>
);

const ArrowIcon = () => (
  <svg
    aria-hidden="true"
    width={14}
    height={14}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    className="transition-transform duration-200 group-hover:translate-x-[3px]"
  >
    <path d="M5 12h14" />
    <path d="M12 5l7 7-7 7" />
  </svg>
);
