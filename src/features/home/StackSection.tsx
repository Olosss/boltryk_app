import { getTranslations } from "next-intl/server";

import { Section } from "@/components/ui/Section";
import { SectionHead } from "@/components/ui/SectionHead";
import { STACK } from "@/content/stack";
import { StackTile } from "@/features/home/StackTile";

export const StackSection = async () => {
  const t = await getTranslations("stack");
  return (
    <Section id="stack">
      <SectionHead number="02" label={t("section-label")} title={t("title")} sub={t("sub")} />
      <ul className="grid grid-cols-2 gap-3 min-[560px]:grid-cols-3 min-[880px]:grid-cols-4 min-[1080px]:grid-cols-5">
        {STACK.map((entry) => (
          <StackTile key={entry.name} {...entry} />
        ))}
      </ul>
    </Section>
  );
};
