import { Metadata } from "next";
import { Locale } from "next-intl";
import { getTranslations } from "next-intl/server";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "FlyChinaPage" });

  return {
    title: t("title"),
  };
}

export default async function FlyChinaPage() {
  return <div>Fly China Page</div>;
}
