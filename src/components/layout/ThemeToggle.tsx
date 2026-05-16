"use client";
import { useTranslations } from "next-intl";

import { useTheme } from "@/components/layout/use-theme";

export const ThemeToggle = () => {
  const t = useTranslations("nav");
  const { theme, toggle } = useTheme();
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={t("theme-toggle")}
      aria-pressed={theme === "light"}
      className="border-border text-fg hover:border-fg hover:bg-subtle inline-grid h-9 w-9 cursor-pointer place-items-center rounded-lg border transition-colors"
    >
      <MoonIcon className="light:hidden block" />
      <SunIcon className="light:block hidden" />
    </button>
  );
};

const MoonIcon = ({ className }: { className?: string }) => (
  <svg
    width={16}
    height={16}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.6}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    className={className}
  >
    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
  </svg>
);

const SunIcon = ({ className }: { className?: string }) => (
  <svg
    width={16}
    height={16}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.6}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    className={className}
  >
    <circle cx={12} cy={12} r={4} />
    <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
  </svg>
);
