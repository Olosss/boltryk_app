import clsx from "clsx";
import { getTranslations } from "next-intl/server";

const ROWS = ["name", "role", "stack", "email", "github", "zone"] as const;

export const AboutCard = async () => {
  const t = await getTranslations("about.card");
  return (
    <aside className="border-border bg-subtle rounded-[14px] border p-6">
      <dl>
        {ROWS.map((row, idx) => (
          <div
            key={row}
            className={clsx(
              "flex justify-between py-3 text-sm",
              idx < ROWS.length - 1 ? "border-border border-b border-dashed" : "pb-0",
            )}
          >
            <dt className="text-muted font-mono text-xs">{t(`${row}-k`)}</dt>
            <dd className="text-fg">{t(`${row}-v`)}</dd>
          </div>
        ))}
      </dl>
    </aside>
  );
};
