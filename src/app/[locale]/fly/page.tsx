import { Metadata } from "next";
import { Locale } from "next-intl";
import { getTranslations } from "next-intl/server";
import Image from "next/image";
import { flyProgramIntroHighlightData } from "./_constants";
import LocationLinks from "./_components/LocationLinks";
import HowToApply from "./_components/HowToApply";
import AdmittedStudentsInfo from "./_components/AdmittedStudentsInfo";
import OtherUSAdmittedInfo from "./_components/OtherUSAdmittedInfo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "FlyPage" });

  return {
    title: t("title"),
  };
}

export default async function FlyPage() {
  const t = await getTranslations("FlyPage");

  return (
    <div className="font-bitter" id="section-1">
      {/* Hero section */}
      <div className="relative bg-[url(/images/project/fly/fly-program-banner.jpg)] bg-no-repeat bg-size-[100%] bg-center">
        <Image
          src="/images/project/fly/fly-program-banner.jpg"
          alt="pic"
          width={1920}
          height={1080}
          className="w-full block"
        />

        <div className="p-[0.7rem_2rem] md:p-[2rem_10.625rem] border-x-4 border-t-4 md:border-x-12 md:border-t-12 border-b-0 hidden md:block z-10 absolute left-1/2 bottom-0 -translate-x-1/2 bg-[#00000080] border-white">
          <h1 className="text-[2rem] md:text-[3rem] leading-[1em] font-bold text-white whitespace-nowrap">
            {t("Hero_Title")}
          </h1>
        </div>
      </div>

      <div className="p-[2rem_0.7rem_3rem] md:p-[5.625rem_0_8rem] font-semibold">
        <div className="w-full md:w-[90%] xl:w-full xl:max-w-[1170px] m-auto">
          <h2 className="mb-7.5 text-center text-[1.6rem] md:text-[2.25rem] leading-[1em]">
            {t("Fly_Program_Intro_Title")}
          </h2>

          <p className="text-lg leading-9 m-[18px_0]">
            {t("Fly_Program_Intro_1")}
          </p>

          <p className="text-lg leading-9 m-[18px_0]">
            {t("Fly_Program_Intro_2")}
          </p>

          <h4 className="text-[20px] mb-4 font-bold">
            {t("Fly_Program_Intro_Highlight_Title")}
          </h4>
          <ul className="ml-[20px]">
            {flyProgramIntroHighlightData.map((hightlight) => (
              <li key={hightlight} className="text-lg list-disc mt-[10px]">
                {t(hightlight)}
              </li>
            ))}
          </ul>
          <h3 className="text-[22px] mt-2 md:mt-17 mb-6 md:mb-7.5">
            {t("Fly_Program_Intro_Location_Title")}
          </h3>
          <LocationLinks />

          <div className="mt-12 md:mt-21.5">
            <video controls src="/images/project/fly/1.mp4"></video>
          </div>

          {/* How to Apply section */}
          <HowToApply />
          {/* Admitted Students Info section */}
          <AdmittedStudentsInfo />
          {/* Other US Admitted Info section */}
          <OtherUSAdmittedInfo />
        </div>
      </div>
    </div>
  );
}
