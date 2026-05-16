"use client";
import clsx from "clsx";
import { useLocale, useTranslations } from "next-intl";

import { usePathname, useRouter } from "@/i18n/navigation";
import { routing, type Locale } from "@/i18n/routing";

export const LangSwitch = () => {
  const t = useTranslations("nav");
  const router = useRouter();
  const pathname = usePathname();
  const current = useLocale() as Locale;

  const handleSelect = (locale: Locale) => {
    if (locale === current) return;
    router.replace(pathname, { locale });
  };

  return (
    <div
      role="group"
      aria-label={t("lang-switch")}
      className="border-border inline-flex h-9 items-center overflow-hidden rounded-lg border"
    >
      {routing.locales.map((locale, idx) => {
        const isActive = locale === current;
        return (
          <button
            key={locale}
            type="button"
            onClick={() => handleSelect(locale)}
            aria-pressed={isActive}
            className={clsx(
              "h-full cursor-pointer px-2.5 font-mono text-[12px] font-medium tracking-[0.04em] uppercase transition-colors",
              isActive ? "bg-fg text-bg" : "text-muted hover:text-fg",
              idx > 0 && "border-border border-l",
            )}
          >
            {locale}
          </button>
        );
      })}
    </div>
  );
};
