"use client";
import clsx from "clsx";
import { useTranslations } from "next-intl";

import { LangSwitch } from "@/components/layout/LangSwitch";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { useScrolled } from "@/components/layout/use-scrolled";
import { Container } from "@/components/ui/Container";

const SECTIONS = [
  { href: "#about", labelKey: "about" },
  { href: "#stack", labelKey: "stack" },
  { href: "#experience", labelKey: "experience" },
  { href: "#areas", labelKey: "areas" },
  { href: "#process", labelKey: "process" },
  { href: "#contact", labelKey: "contact" },
] as const;

export const TopNav = () => {
  const t = useTranslations("nav");
  const scrolled = useScrolled(16);

  return (
    <nav
      className={clsx(
        "sticky top-0 z-50 border-b transition-[background,border-color,backdrop-filter] duration-200",
        scrolled
          ? "border-border bg-bg/75 backdrop-blur-md backdrop-saturate-150"
          : "border-transparent",
      )}
    >
      <Container>
        <div className="flex h-16 items-center justify-between">
          <a
            href="#hero"
            className="text-fg inline-flex items-center gap-2.5 font-semibold tracking-[-0.02em]"
          >
            <span className="bg-fg text-bg grid h-[22px] w-[22px] place-items-center rounded-[5px] font-mono text-[12px] font-bold">
              AB
            </span>
            <span>{t("brand-name")}</span>
          </a>
          <div className="flex items-center gap-7">
            {SECTIONS.map((s) => (
              <NavAnchor key={s.href} href={s.href} label={t(s.labelKey)} />
            ))}
            <LangSwitch />
            <ThemeToggle />
          </div>
        </div>
      </Container>
    </nav>
  );
};

const NavAnchor = ({ href, label }: { href: string; label: string }) => (
  <a
    href={href}
    className="text-muted after:bg-fg after:ease-out-quart hover:text-fg relative hidden text-sm transition-colors after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:transition-[width] after:duration-[250ms] hover:after:w-full md:inline-block"
  >
    {label}
  </a>
);
