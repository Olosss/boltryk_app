import { getTranslations, setRequestLocale } from "next-intl/server";

type Props = {
  params: Promise<{ locale: string }>;
};

export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("home");
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8">
      <p className="text-lg text-gray-500">{t("under-construction")}</p>
    </main>
  );
}
