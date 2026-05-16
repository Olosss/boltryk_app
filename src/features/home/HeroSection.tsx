import { getTranslations } from "next-intl/server";

import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { StatusPill } from "@/components/ui/StatusPill";
import { HeroBackdrop } from "@/features/home/HeroBackdrop";
import { KineticHeadline } from "@/features/home/KineticHeadline";

const META_KEYS = ["location", "experience", "specialization", "status"] as const;

export const HeroSection = async () => {
  const t = await getTranslations("hero");
  return (
    <header
      id="hero"
      className="relative overflow-hidden pt-[72px] pb-[88px] sm:pt-[108px] sm:pb-[128px]"
    >
      <HeroBackdrop />
      <Container className="relative">
        <StatusPill>{t("status")}</StatusPill>
        <KineticHeadline main={t("headline-main")} accent={t("headline-accent")} />
        <p className="text-muted mb-9 max-w-[56ch] text-[clamp(16px,1.6vw,19px)]">{t("lede")}</p>
        <div className="flex flex-wrap gap-3">
          <Button href="#contact" variant="primary" showArrow>
            {t("cta-primary")}
          </Button>
          <Button href="#areas" variant="ghost">
            {t("cta-secondary")}
          </Button>
        </div>
        <dl className="border-border mt-14 grid grid-cols-2 gap-6 border-t pt-8 sm:grid-cols-4">
          {META_KEYS.map((key) => (
            <div key={key}>
              <dt className="text-muted font-mono text-[11px] tracking-[0.04em] uppercase">
                {t(`meta.${key}-k`)}
              </dt>
              <dd className="text-fg mt-1.5 text-[15px]">{t(`meta.${key}-v`)}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </header>
  );
};
