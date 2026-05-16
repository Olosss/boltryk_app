import { setRequestLocale } from "next-intl/server";

import { AboutSection } from "@/features/home/AboutSection";
import { HeroSection } from "@/features/home/HeroSection";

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
    </main>
  );
}
