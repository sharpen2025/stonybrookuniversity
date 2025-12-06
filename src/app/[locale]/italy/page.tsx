import { Metadata } from "next";
import { Locale } from "next-intl";
import { getTranslations } from "next-intl/server";
import FlyWrapper from "../_components/FlyWrapper";
import Button from "../_components/button";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "FlyItalyPage" });

  return {
    title: t("title"),
  };
}

export default async function FlyItalyPage() {
  const t = await getTranslations("FlyItalyPage");

  return (
    <FlyWrapper
      image="/images/project/fly/banner-3.jpg"
      title={t("Fly_Italy_Title")}
    >
      <p className="text-lg leading-9 m-[18px_0]">{t("Content")}</p>

      <Button
        className="font-semibold mt-[40px]"
        href="https://www.stonybrook.edu/commcms/studyabroad/fly/locations/italy.php"
        target="_blank"
      >
        {t("FLY@FUA_Button")}
      </Button>
    </FlyWrapper>
  );
}
