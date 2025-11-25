import { getTranslations } from "next-intl/server";
import { Metadata } from "next";
import { Locale } from "next-intl";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "HomePage" });

  return {
    title: t("title"),
  };
}

export default async function HomePage() {
  const t = await getTranslations("HomePage");

  return <div>{t("title")}</div>;
}
