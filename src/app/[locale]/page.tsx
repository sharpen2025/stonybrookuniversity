import { getLocale, getTranslations } from "next-intl/server";
import { Metadata } from "next";
import { Locale } from "next-intl";
import { cn } from "@/lib/utils";
import Button from "./_components/button";
import { rankingsData } from "./_home/constants";
import Image from "next/image";
import FlyCtaButton from "./_home/components/FlyCtaButton";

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
  const locale = await getLocale();

  return (
    <>
      {/* Hero setion */}
      <div
        className={cn(
          "relative overflow-hidden bg-[url(/images/home/banner-1.jpg)]",
          "h-80 overflow-hidden bg-no-repeat bg-center bg-size-[auto_100%]",
          "md:bg-cover md:bg-position-[center_30%] md:h-[720px]"
        )}
      >
        <div className="z-10 absolute left-0 top-0 w-full h-full bg-[linear-gradient(90deg,rgba(0,0,0,.45),transparent)]" />

        <div
          className={cn(
            "z-10 absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 text-white",
            "text-center w-full",
            "md:text-left md:w-[90%]",
            "xl:m-auto xl:w-[1170px]"
          )}
        >
          <h1
            className={cn(
              "text-[2.8rem] leading-[1em] font-alumni-sans md:text-[58px]",
              locale === "en" ? "font-extrabold" : "font-normal"
            )}
          >
            {t("Hero_Title")}
          </h1>

          <p className="leading-[1.5em] md:leading-[1.7em] mt-[30px] font-semibold">
            {t("Hero_Description_Top")}
            <br />
            {t("Hero_Description_Bottom")}
          </p>
        </div>
      </div>

      {/* Upcoming section */}
      <div className="p-[2rem_0.5rem] bg-[url(/images/home/2.png)] bg-no-repeat bg-center bg-cover aspect-16/3 flex  items-center justify-center">
        <div className="w-full md:w-[90%] xl:max-w-[1170px] m-auto text-center text-white">
          <h3 className="text-4xl leading-[1em] mb-[40px] font-barlow-semi-condensed font-bold">
            {t("Upcoming_Title")}
          </h3>

          <p className="font-bitter text-[20px] font-semibold">
            {t("Upcoming_Description")}
          </p>

          <Button
            variant="outlineWhite"
            className="mt-[50px]"
            href="http://stonybrook.edu/calendar"
            target="_blank"
          >
            {t("Upcoming_Button")}
          </Button>
        </div>
      </div>

      {/* Rankings section */}
      <div className="pb-4 md:pb-[115px] bg-white">
        <h3
          className={cn(
            "leading-[1em] text-center text-[#808080] font-bitter font-semibold",
            "text-[1.6rem] p-[2rem_0_1.5rem] md:p-[80px_0_45px] md:text-[2.25rem]"
          )}
        >
          {t("Rankings_Title")}
        </h3>

        <div className="w-full md:w-[90%] xl:max-w-[1170px] m-auto">
          <div className="p-[1.5rem_0] md:p-0 grid grid-cols-2 md:grid-cols-4 gap-x-[20px] gap-y-8">
            {rankingsData.map(({ title, description, number, isTop }) => (
              <div
                key={`rankings-${title}`}
                className="flex flex-col items-center font-bitter"
              >
                <div className="relative inline-block text-[2.5rem] leading-[1.2em] font-bold text-[#900] border-b-10 border-b-[#990000] w-fit">
                  {isTop && (
                    <span className="inline-block origin-[50%] -rotate-90 text-base text-[#666] align-top text-center leading-11 font-semibold">
                      TOP
                    </span>
                  )}
                  {`${isTop ? "" : "#"}${number}`}
                </div>

                <p className="text-[1rem] md:text-[1.25rem] mt-7 text-center font-semibold">
                  {t(title)}
                </p>

                <Image
                  src="/images/home/icon-1.png"
                  alt="icon"
                  width={25}
                  height={25}
                  className="m-[15px_auto_20px]"
                />

                <p className="text-[14px] md:text-base text-[#4b4b4b] text-center font-semibold">
                  {t(description)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* FLY CTA section */}
      <div className="p-[2rem_0] md:p-[4.875rem_0] text-center bg-[url(/images/home/3.jpg)] bg-no-repeat bg-center bg-cover md:bg-size-[100%] font-bitter">
        <h3 className="text-[1.6rem] md:text-[2.25rem] leading-[1em] text-center text-[#808080] font-semibold">
          {t("FLY_CTA_Title")}
        </h3>

        <p className="mt-[30px] text-[20px] text-[#808080] font-semibold">
          {t("FLY_CTA_Subtitle")}
        </p>

        <FlyCtaButton />
      </div>
    </>
  );
}
