import { getTranslations } from "next-intl/server";
import type { ReactNode } from "react";

import { Section } from "@/components/ui/Section";
import { SectionHead } from "@/components/ui/SectionHead";
import { AboutCard } from "@/features/home/AboutCard";
import { AboutRail } from "@/features/home/AboutRail";

const PARAGRAPHS = ["p1", "p2", "p3"] as const;

const renderHighlight = (chunks: ReactNode) => (
  <strong className="text-fg font-medium">{chunks}</strong>
);

export const AboutSection = async () => {
  const t = await getTranslations("about");
  return (
    <Section id="about">
      <SectionHead number="01" label={t("section-label")} title={t("title")} sub={t("sub")} />
      <div className="grid grid-cols-1 items-start gap-8 min-[880px]:grid-cols-[1.4fr_1fr] min-[880px]:gap-16">
        <AboutRail>
          {PARAGRAPHS.map((key) => (
            <p key={key} className="text-muted mb-4 max-w-[60ch] text-[17px] last:mb-0">
              {t.rich(key, { b: renderHighlight })}
            </p>
          ))}
        </AboutRail>
        <AboutCard />
      </div>
    </Section>
  );
};
