import { getTranslations } from "next-intl/server";

import { Section } from "@/components/ui/Section";
import { SectionHead } from "@/components/ui/SectionHead";
import { EXPERIENCE } from "@/content/experience";
import { TimelineItem } from "@/features/home/TimelineItem";

export const ExperienceSection = async () => {
  const t = await getTranslations("experience");
  return (
    <Section id="experience">
      <SectionHead number="03" label={t("section-label")} title={t("title")} sub={t("sub")} />
      <ol className="before:bg-border relative pl-7 before:absolute before:top-1.5 before:bottom-1.5 before:left-1.5 before:w-px before:content-['']">
        {EXPERIENCE.map((r) => (
          <TimelineItem
            key={r.id}
            role={t(`roles.${r.id}.role`)}
            at={t(`roles.${r.id}.at`)}
            date={t(`roles.${r.id}.date`)}
            description={t(`roles.${r.id}.description`)}
            tags={r.tags}
          />
        ))}
      </ol>
    </Section>
  );
};
