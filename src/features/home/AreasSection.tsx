import { getTranslations } from "next-intl/server";
import type { ReactNode } from "react";

import { Section } from "@/components/ui/Section";
import { SectionHead } from "@/components/ui/SectionHead";
import { AREAS, type AreaEntry } from "@/content/areas";
import { AreaCard } from "@/features/home/AreaCard";
import {
  BleSvg,
  EcommerceSvg,
  EdHealthTechSvg,
  FoodieSvg,
  HealthGamesSvg,
  HeavyDataSvg,
} from "@/features/home/AreaSvgs";

const SVG_BY_ID: Record<AreaEntry["id"], ReactNode> = {
  ble: <BleSvg />,
  "health-games": <HealthGamesSvg />,
  ecommerce: <EcommerceSvg />,
  "heavy-data": <HeavyDataSvg />,
  edhealth: <EdHealthTechSvg />,
  foodie: <FoodieSvg />,
};

export const AreasSection = async () => {
  const t = await getTranslations("areas");
  return (
    <Section id="areas">
      <SectionHead number="04" label={t("section-label")} title={t("title")} sub={t("sub")} />
      <div className="grid grid-cols-1 gap-5 min-[880px]:grid-cols-2">
        {AREAS.map((area) => (
          <AreaCard
            key={area.id}
            metric={t(`items.${area.id}.metric`)}
            category={t(`items.${area.id}.category`)}
            stage={t(`items.${area.id}.stage`)}
            title={t(`items.${area.id}.title`)}
            description={t(`items.${area.id}.description`)}
            tags={area.tags}
            svg={SVG_BY_ID[area.id]}
          />
        ))}
      </div>
    </Section>
  );
};
