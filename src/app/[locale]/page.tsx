import { setRequestLocale } from "next-intl/server";

import { AboutSection } from "@/features/home/AboutSection";
import { AreasSection } from "@/features/home/AreasSection";
import { CtaSection } from "@/features/home/CtaSection";
import { ExperienceSection } from "@/features/home/ExperienceSection";
import { HeroSection } from "@/features/home/HeroSection";
import { ProcessSection } from "@/features/home/ProcessSection";
import { StackSection } from "@/features/home/StackSection";

type Props = {
  params: Promise<{ locale: string }>;
};

export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <main>
      <HeroSection />
      <AboutSection />
      <StackSection />
      <ExperienceSection />
      <AreasSection />
      <ProcessSection />
      <CtaSection />
    </main>
  );
}
