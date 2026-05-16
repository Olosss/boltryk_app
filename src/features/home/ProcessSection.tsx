import { getTranslations } from "next-intl/server";

import { Section } from "@/components/ui/Section";
import { SectionHead } from "@/components/ui/SectionHead";
import { ProcessStep } from "@/features/home/ProcessStep";

const STEPS = [
  { id: "requirements", target: 1 },
  { id: "architecture", target: 2 },
  { id: "delivery", target: 3 },
  { id: "quality", target: 4 },
] as const;

export const ProcessSection = async () => {
  const t = await getTranslations("process");
  return (
    <Section id="process">
      <SectionHead number="05" label={t("section-label")} title={t("title")} sub={t("sub")} />
      <ol className="grid grid-cols-1 gap-4 min-[520px]:grid-cols-2 min-[880px]:grid-cols-4">
        {STEPS.map((step) => (
          <ProcessStep
            key={step.id}
            target={step.target}
            title={t(`steps.${step.id}.title`)}
            description={t(`steps.${step.id}.description`)}
          />
        ))}
      </ol>
    </Section>
  );
};
