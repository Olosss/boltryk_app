import clsx from "clsx";
import { getTranslations } from "next-intl/server";

import { CONTACT } from "@/content/contact";

type AboutRow = { key: string; href?: string };

const ROWS: readonly AboutRow[] = [
  { key: "name" },
  { key: "role" },
  { key: "stack" },
  { key: "email" },
  { key: "github", href: CONTACT.github },
  { key: "zone" },
];

export const AboutCard = async () => {
  const t = await getTranslations("about.card");
  return (
    <aside className="border-border bg-subtle rounded-[14px] border p-6">
      <dl>
        {ROWS.map((row, idx) => (
          <div
            key={row.key}
            className={clsx(
              "flex justify-between py-3 text-sm",
              idx < ROWS.length - 1 ? "border-border border-b border-dashed" : "pb-0",
            )}
          >
            <dt className="text-muted font-mono text-xs">{t(`${row.key}-k`)}</dt>
            <dd className="text-fg">
              {row.href ? (
                <a
                  href={row.href}
                  target="_blank"
                  rel="noopener"
                  className="hover:text-muted transition-colors"
                >
                  {t(`${row.key}-v`)}
                </a>
              ) : (
                t(`${row.key}-v`)
              )}
            </dd>
          </div>
        ))}
      </dl>
    </aside>
  );
};
