import { getTranslations } from "next-intl/server";

import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { CONTACT } from "@/content/contact";

const CTA_MASK = "radial-gradient(ellipse 60% 50% at 50% 50%, #000 30%, transparent 80%)";

export const CtaSection = async () => {
  const t = await getTranslations("cta");
  return (
    <section id="contact" className="pt-16 pb-8 sm:pt-24">
      <Container>
        <div className="border-border bg-subtle relative overflow-hidden rounded-[16px] border px-6 py-12 text-center sm:rounded-[20px] sm:px-12 sm:py-18">
          <div
            aria-hidden
            className="bg-grid pointer-events-none absolute inset-0"
            style={{ maskImage: CTA_MASK, WebkitMaskImage: CTA_MASK }}
          />
          <p className="text-muted relative mb-7">{t("text")}</p>
          <div className="relative flex flex-wrap justify-center gap-3">
            <Button href={`mailto:${CONTACT.email}`} variant="primary" showArrow>
              {t("button")}
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
};
