import { Metadata } from "next";
import { Locale } from "next-intl";
import { getTranslations } from "next-intl/server";
import Image from "next/image";
import Button from "../_components/button";
import {
  medalsData1,
  medalsData2,
  rankedProgramsProgramsData,
  sbuRankingsData,
  statisticsData,
  collegesAndSchoolsData,
  nobelPrizeWinnersData,
  researchProgramsData1,
  researchProgramsData2,
  campusLocationNumData,
  campusLodationData,
  campusResidencesData,
  campusSafetyData,
  campusSafetyProgramsData,
  chinaEngagementData,
} from "./_constants";
import { cn } from "@/lib/utils";
import { campusAmenitiesData } from "./_constants/campus-amenities";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "AboutPage" });

  return {
    title: t("title"),
  };
}

export default async function AboutPage() {
  const t = await getTranslations("AboutPage");
  const tCommon = await getTranslations("Common");
  const tNavigation = await getTranslations("Navigation");

  return (
    <div className="font-bitter">
      {/* Hero section */}
      <div className="relative bg-[url(/images/about/about-masthead.jpg)] bg-no-repeat bg-size-[100%] bg-center">
        <Image
          src="/images/about/about-masthead.jpg"
          alt="about-masthead"
          width={1920}
          height={1080}
          className="w-full block"
        />

        <div className="p-[0.7rem_2rem] md:p-[1.875rem_7.5rem] border-x-4 border-t-4 md:border-x-12 md:border-t-12 border-b-0 hidden md:block z-10 absolute left-1/2 bottom-0 -translate-x-1/2 bg-[#00000080] border-white">
          <h1 className="text-[2rem] md:text-[3rem] leading-[1em] font-bold text-white whitespace-nowrap">
            {t("Hero_Title")}
          </h1>
        </div>
      </div>
      {/* Overview & History section (1) */}
      <div
        className="p-[2.5rem_0_2rem] md:p-[92px_0_60px] text-[1.8rem] md:text-[40px] text-primary-text-color text-center font-semibold"
        id="section-1"
      >
        {t("Overview_History_Title")}
      </div>
      {/* Overview & History introduction */}
      <div className="p-[2rem_0.7rem_3rem] md:p-[3.75rem_0_5.625rem] bg-[#828282] text-white text-center">
        <div className="w-full md:w-[90%] xl:w-full xl:max-w-[1170px] m-auto">
          <h2 className="mb-8 text-[1.6rem] md:text-[2.25rem] leading-[1em] font-bold">
            {t("Hero_Title")}
          </h2>
          <p className="m-[18px_0] text-lg leading-9 font-semibold">
            {t("Overview_History_Introduction")}
          </p>
          <Button
            className="m-[2.8rem_auto_0]"
            href="https://www.stonybrook.edu/about/facts-and-rankings/"
            target="_blank"
          >
            {tCommon("Learn_More")}
          </Button>
        </div>
      </div>
      {/* History section */}
      <div className="p-[55px_0_0]">
        <div className="w-full md:w-[90%] xl:w-full xl:max-w-[1170px] m-auto">
          <h2 className="text-[32px] text-center font-semibold">
            {t("History_Title")}
          </h2>

          <div className="flex justify-between items-start mt-[30px] flex-wrap p-[0_0.7rem] md:p-0 md:flex-nowrap">
            <div>
              <p className="m-[18px_0] text-lg leading-9 font-semibold mt-0">
                {t("History_Content_1")}
              </p>
              <p className="m-[18px_0] text-lg leading-9 font-semibold">
                {t("History_Content_2")}
              </p>
              <p className="m-[18px_0] text-lg leading-9 font-semibold">
                {t("History_Content_3")}
              </p>
              <Button
                className="m-auto md:mt-8 md:m-0"
                href="https://www.stonybrook.edu/about/history/"
                target="_blank"
              >
                {tCommon("Learn_More")}
              </Button>
            </div>
            <Image
              src="/images/about/2.jpg"
              alt="icon"
              width={500}
              height={500}
              className="ml-0 mt-8 w-full block md:shrink-0 md:w-[349px] md:ml-[50px] object-cover"
            />
          </div>
        </div>
      </div>
      {/* Facts & Rankings section (2) */}
      <div
        className="p-[2.5rem_0_2rem] md:p-[92px_0_60px] text-[1.8rem] md:text-[40px] text-primary-text-color text-center font-semibold"
        id="section-2"
      >
        {t("Facts_Rankings_Title")}
      </div>
      {/* Suny System section */}
      <div className="p-[50px_0_65px] text-center bg-[url(/images/about/bg-1.jpg)] bg-no-repeat bg-center bg-cover">
        <h2 className="mb-[50px] leading-[1em] text-[1.6rem] md:text-[2.25rem] font-semibold">
          {t("Suny_System_Title")}
        </h2>

        <div className="mt-8">
          <span className="text-[28px] text-primary-text-color font-semibold">
            {t("Suny_System_Content_1")}
          </span>
          <div className="text-lg mt-[10px] font-semibold">
            {t("Suny_System_Content_2")}
          </div>
          <div className="text-lg mt-[10px] font-semibold">
            {t("Suny_System_Content_3")}
          </div>
        </div>
        <div className="mt-8">
          <span className="text-[28px] text-primary-text-color font-semibold">
            {t("Suny_System_Content_4")}
          </span>
          <div className="text-lg mt-[10px] font-semibold">
            {t("Suny_System_Content_5")}
          </div>
          <div className="text-lg mt-[10px] font-semibold">
            {t("Suny_System_Content_6")}
          </div>
          <div className="text-lg mt-[10px] font-semibold">
            {t("Suny_System_Content_7")}
          </div>
          <div className="text-lg mt-[10px] font-semibold">
            {t("Suny_System_Content_8")}
          </div>
        </div>
        <div className="mt-8">
          <div className="text-lg mt-[10px] font-semibold">
            {t("Suny_System_Content_9")}
          </div>
          <div className="text-lg mt-[10px] font-semibold">
            {t("Suny_System_Content_10")}
          </div>
          <div className="text-lg mt-[10px] font-semibold">
            <span className="text-[28px] text-primary-text-color">
              376,534&nbsp;
            </span>
            {t("Suny_System_Content_11")}
          </div>
        </div>
      </div>
      {/* SBU Rankings section */}
      <div className="bg-cover p-[100px_0_78px] bg-[url(/images/home/2.png)] bg-no-repeat bg-center text-white">
        <h2 className="text-center text-[1.6rem] md:text-[2.25rem] leading-[1em] font-semibold">
          {t("SBU_Rankings_Title")}
        </h2>
        <div className="w-full md:w-[90%] xl:w-full xl:max-w-[1170px] m-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 mt-[65px] p-[1.5rem_0] md:p-0 gap-y-8 gap-x-4">
            {sbuRankingsData.map(({ number, description, image, source }) => (
              <div key={description} className="text-center text-white">
                <span className="text-[2.2rem] md:text-[2.5rem] leading-[1em] font-bold">
                  {number}
                </span>
                <p className="text-[1rem] md:text-[1.25rem] mt-3 md:mt-7 font-bold mx-auto">
                  {t(description)}
                </p>
                <div className="m-[2rem_auto_0] md:m-[7.5rem_auto_0] w-24 h-0.25 bg-white" />

                <Image
                  src={image}
                  alt={description}
                  width={110} // Next.js 요구사항 때문에 유지 (max 기준)
                  height={100}
                  sizes="(max-width: 768px) 80px, 110px"
                  className="mx-auto mt-4 mb-4 md:mt-10 md:mb-[2.8rem] w-[80px] md:w-[110px]"
                />

                <p className="text-sm md:text-base leading-[1.5em] font-semibold">
                  {t(source)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* Ranked Programs section */}
      <div className="p-[40px_0_1rem] md:p-[40px_0_30px]">
        <h2 className="text-[1.6rem] md:text-[2.25rem] leading-[1em] text-center mb-[60px] font-semibold">
          {t("RankedPrograms_Title")}
        </h2>
        <div className="w-full md:w-[90%] xl:w-full xl:max-w-[1170px] m-auto">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-y-8 gap-x-4">
            {rankedProgramsProgramsData.map(({ number, name, source }) => (
              <div key={name} className="text-center">
                <div className="relative inline-block text-[2.5rem] leading-[1.2em] font-bold text-[#900] border-b-10 border-b-[#990000] w-fit">
                  <span className="text-[85%]">#</span>
                  {number.replace("#", "")}
                </div>
                <p className="text-[1rem] md:text-[1.25rem] mt-[0.7rem] font-semibold">
                  {t(name)}
                </p>
                <Image
                  src="/images/home/icon-1.png"
                  alt="icon"
                  width={25}
                  height={25}
                  className="block m-[15px_auto_20px]"
                />
                <p className="text-sm md:text-base leading-[1.5em] text-[#4b4b4b] font-semibold">
                  {t(source)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* Nobel Prize section */}
      <div className="text-[32px] p-[100px_0] text-center text-white bg-[url(/images/about/bg-2.png)] bg-no-repeat bg-center bg-cover">
        <p className="font-bold">{t("NobelPrize_Yang_Text")}</p>
      </div>
      {/* Statistics section */}
      <div
        className="bg-[url(/images/home/4.jpg),url(/images/home/5.jpg)] bg-position-[center_calc(100%+1px),center] bg-size-[100%]"
        style={{ backgroundRepeat: "no-repeat, repeat-y" }}
      >
        <div className="w-full md:w-[90%] xl:w-full xl:max-w-[1170px] m-auto text-center pt-8 md:pt-14 pb-40 md:pb-115">
          {statisticsData.map(({ number, description }) => (
            <div key={description} className="mt-10">
              <h4 className="text-[40px] text-[#900] mb-3 font-semibold">
                {number}
              </h4>

              <p className="text-lg w-[66%] m-auto font-semibold">
                {t(description)}
              </p>
            </div>
          ))}
        </div>
      </div>
      {/* Medals section */}
      <div className="bg-size-[auto_100%] md:bg-cover p-[72px_0_75px] bg-[url(/images/about/bg-3.jpg)] bg-no-repeat bg-center">
        <div className="w-full md:w-[90%] xl:w-full xl:max-w-[1170px] m-auto">
          <div className="flex items-center justify-center flex-wrap md:flex-nowrap">
            {medalsData1.map(({ image, title, isBig }) => (
              <div
                key={title}
                className="not-first:mt-8 md:not-first:mt-0 md:mt-0 ml-0 not-first:md:ml-[50px] w-full md:w-auto"
              >
                <Image
                  src={image}
                  alt={title}
                  width={isBig ? 298 : 160}
                  height={160}
                  className="m-auto block"
                />

                <p className="text-lg mt-5 text-center font-semibold">
                  {t(title)}
                </p>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-center flex-wrap md:flex-nowrap mt-[45px]">
            {medalsData2.map(({ image, title, isBig }) => (
              <div
                key={title}
                className="not-first:mt-8 md:not-first:mt-0 md:mt-0 ml-0 not-first:md:ml-[50px] w-full md:w-auto"
              >
                <Image
                  src={image}
                  alt={title}
                  width={isBig ? 298 : 160}
                  height={160}
                  className="m-auto block"
                />

                <p className="text-lg mt-5 text-center font-semibold max-w-[260px] mx-auto">
                  {t(title)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* Nobel Prize Winners section */}
      <div className="bg-size-[auto_100%] md:bg-cover p-[50px_0_85px] bg-[url(/images/about/bg-4.png)] bg-no-repeat bg-center">
        <div className="w-full md:w-[90%] xl:w-full xl:max-w-[1170px] m-auto">
          <h2 className="text-center text-white text-[1.6rem] md:text-[2.25rem] leading-[1em] font-semibold">
            {t("Nobel_Prize_Winners_Title")}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-4 mt-[110px] p-[0_0.7rem] md:p-0 gap-x-[90px]">
            {nobelPrizeWinnersData.map(({ description, image, name }) => (
              <div key={name} className="flex flex-col items-center">
                <Image
                  src={image}
                  alt={name}
                  width={225}
                  height={328}
                  className="w-full h-auto mb-[20px] object-cover"
                />

                <span className="text-[24px] text-center text-white font-semibold">
                  {t(name)}
                </span>

                <p className="text-lg mt-[10px] font-semibold text-white text-center">
                  {t(description)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* Student_Statistics */}
      <div className="p-[2rem_0] md:p-[70px_0_75px] bg-white">
        <div className="w-full md:w-[90%] xl:w-full xl:max-w-[1170px] m-auto">
          {/* info */}
          <div className="flex flex-col md:flex-row">
            {/* left */}
            <div
              className={cn(
                "flex flex-col text-center w-full p-[25px_0]",
                "border-r-0 md:border-r-2 border-r-[#94120b]",
                "border-b-2 md:border-b-0 border-b-[#94120b]"
              )}
            >
              <h3 className="text-center text-[32px] font-semibold">
                {t("Student_Statistics_Left_1")}

                <p className="text-lg mt-[10px] font-semibold">
                  {t("Student_Statistics_Left_2")}
                </p>
              </h3>

              <span className="text-[40px] mt-[25px] text-primary-text-color font-semibold text-center">
                26,000+
              </span>
              <p className="text-lg w-[70%] m-auto font-semibold">
                {t("Student_Statistics_Left_3")}
              </p>

              <span className="text-[40px] mt-[25px] text-primary-text-color font-semibold text-center">
                18,000+
              </span>
              <p className="text-lg w-[70%] m-auto font-semibold">
                {t("Student_Statistics_Left_4")}
              </p>

              <span className="text-[40px] mt-[25px] text-primary-text-color font-semibold text-center">
                8,400+
              </span>
              <p className="text-lg w-[70%] m-auto font-semibold">
                {t("Student_Statistics_Left_5")}
              </p>

              <p className="mt-[20px] w-full text-lg m-auto font-semibold">
                {t("Student_Statistics_Left_6")}
                <span className="text-[40px] text-primary-text-color font-semibold">
                  40%
                </span>
                {t("Student_Statistics_Left_7")}
              </p>
              <p className="text-lg w-[70%] m-auto font-semibold">
                <span className="text-[40px] text-primary-text-color font-semibold">
                  3,435
                </span>
                {t("Student_Statistics_Left_8")}
              </p>
            </div>

            {/* right */}
            <div className="flex flex-col text-center w-full p-[25px_0]">
              <h3 className="text-center text-[32px] font-semibold">
                {t("Student_Statistics_Right_1")}

                <p className="text-lg mt-[10px] font-semibold">(2022-2023)</p>
              </h3>

              <span className="text-[40px] mt-[25px] text-primary-text-color font-semibold">
                95%
              </span>
              <p className="text-lg w-[70%] text-center font-semibold mx-auto">
                {t("Student_Statistics_Right_2")}
              </p>

              <p className="text-[40px] mt-[25px] text-primary-text-color text-center font-semibold">
                {t("Student_Statistics_Right_3")}
                <br />
                {t("Student_Statistics_Right_4")}
              </p>
              <p className="text-lg w-[70%] text-center font-semibold mx-auto">
                {t("Student_Statistics_Right_5")}
              </p>
            </div>
          </div>

          {/* image */}
          <Image
            src="/images/about/7.jpg"
            alt="pic"
            width={540}
            height={280}
            className="object-cover w-full md:max-w-[540px] m-[20px_auto_60px]"
          />

          {/* more info */}
          <div className="text-center">
            <h3 className="text-[32px] mb-[40px] font-semibold">
              {t("Student_Statistics_Bottom_1")}
            </h3>

            <p className="font-semibold text-lg">
              {t("Student_Statistics_Bottom_2")}
            </p>
            <p className="mt-[10px] font-semibold text-lg">
              {t("Student_Statistics_Bottom_3")}
            </p>

            <div className="flex items-center gap-[85px] mt-[40px] justify-center">
              <div className="flex flex-col items-center font-semibold leading-10">
                <p className="text-[40px] text-center text-primary-text-color">
                  60+
                </p>
                <p className="text-lg text-center">
                  {t("Student_Statistics_Bottom_4")}
                </p>
              </div>

              <div className="flex flex-col items-center font-semibold leading-10">
                <p className="text-[40px] text-center text-primary-text-color">
                  80+
                </p>
                <p className="text-lg text-center">
                  {t("Student_Statistics_Bottom_5")}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Colleges And Schools section */}
      <div className="p-[2rem_0.7rem] md:p-[60px_55px_80px] bg-black">
        <h2 className="text-white text-center leading-[1em] text-[1.6rem] md:text-[2.25rem] font-semibold">
          {t("Colleges_Schools_Title")}
        </h2>

        <div className="mt-[50px] grid grid-cols-1 md:grid-cols-4 gap-x-[30px] gap-y-0">
          {collegesAndSchoolsData.map(({ image, title }) => (
            <div key={title} className="w-full h-full">
              <div className="h-[80px] md:h-[140px] text-xl flex items-center justify-center p-[10px_0] text-center text-white bg-[url(/images/about/bg-5.jpg)] bg-no-repeat bg-center bg-size-[100%_100%] font-bold">
                {t(title)}
              </div>

              <Image
                src={image}
                alt={title}
                width={540}
                height={280}
                className="w-full aspect-586/569 object-cover"
              />
            </div>
          ))}
        </div>
      </div>
      {/* Research Programs section */}
      <div className="p-[2rem_0.7rem] md:p-[105px_0_115px] relative bg-[url(/images/about/bg-6.jpg)] bg-no-repeat bg-position-[center_bottom] bg-size-[100%]">
        <div className="w-full md:w-[90%] xl:w-full xl:max-w-[1170px] m-auto flex flex-col md:flex-row">
          {/* left */}
          <div
            className={cn(
              "w-full flex flex-col p-[20px_2.5rem]",
              "border-r-0 md:border-r-2 border-r-[#94120b]",
              "border-b-2 md:border-b-0 border-b-[#94120b]"
            )}
          >
            <h3 className="text-black text-[32px] font-semibold">
              {t("Research_Programs_Left_1")}
            </h3>

            <ul className="mt-[45px] font-semibold">
              {researchProgramsData1.map(({ title, children }) => (
                <li
                  key={title}
                  className="relative text-lg before:content-[''] before:inline-block before:w-[6px] before:h-[6px] before:mr-[6px] before:rounded-full before:bg-main-bg-color before:align-[3px] not-first:mt-[18px]"
                >
                  {t(title)}
                  {children && (
                    <ul className="mt-[10px] ml-[30px]">
                      {children.map((child) => (
                        <li
                          key={child}
                          className="relative text-lg mt-[18px] before:content-[''] before:inline-block before:w-[8px] before:h-[8px] before:mr-[6px] before:rounded-full before:bg-white before:border before:border-main-bg-color before:align-[3px]"
                        >
                          {t(child)}
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* right */}
          <div className="w-full flex flex-col p-[20px_2.5rem]">
            <h3 className="text-black text-[32px] font-semibold">
              {t("Research_Programs_Right_1")}
            </h3>

            <ul className="mt-[45px] font-semibold">
              {researchProgramsData2.map(({ title }) => (
                <li
                  key={title}
                  className="relative text-lg before:content-[''] before:inline-block before:w-[6px] before:h-[6px] before:mr-[6px] before:rounded-full before:bg-main-bg-color before:align-[3px] not-first:mt-[18px]"
                >
                  {t(title)}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      {/* Campus Location section */}
      <div className="p-[80px_0]">
        <div className="w-full md:w-[90%] xl:w-full xl:max-w-[1170px] m-auto p-[0_0.7rem] md:p-0 flex flex-col md:flex-row gap-6 md:gap-12.5">
          <Image
            src="/images/about/facts-history.jpg"
            alt="pic"
            width={328}
            height={368}
            className="w-full md:max-w-[328px] md:max-h-[368px] h-auto object-cover"
          />

          <div>
            <h3 className="text-[32px] font-semibold">
              {t("Campus_Location_Title")}
            </h3>

            <div className="mt-[25px] flex">
              {campusLocationNumData.map(({ num, text }) => (
                <div
                  key={text}
                  className="pl-0 md:pl-[50px] not-first:ml-[80px] flex flex-col items-start"
                >
                  <span className="text-[30px] text-primary-text-color font-semibold">
                    {num}
                  </span>
                  <p className="text-lg font-semibold">{t(text)}</p>
                </div>
              ))}
            </div>

            <div className="mt-[40px] flex flex-col items-start">
              <h4 className="text-[26px] font-semibold">
                {t("Campus_Location_Location_Title")}
              </h4>

              <ul className="font-semibold">
                {campusLodationData.map((location) => (
                  <li
                    key={location}
                    className="relative text-lg before:content-[''] before:inline-block before:w-[6px] before:h-[6px] before:mr-[6px] before:rounded-full before:bg-main-bg-color before:align-[3px] mt-[18px]"
                  >
                    {t(location)}
                  </li>
                ))}
              </ul>
            </div>

            {/*  */}
          </div>
        </div>
      </div>
      {/* Campus Residences section */}
      <div className="p-[50px_0_65px] text-center bg-[url(/images/about/bg-1.jpg)] bg-no-repeat bg-center bg-cover">
        <h2 className="mb-[10px] text-[1.6rem] md:text-[2.25rem] leading-[1em] font-semibold">
          {t("Campus_Residences_Title")}
        </h2>
        <p className="text-lg md:text-[28px] font-semibold">
          {t("Campus_Residences_1")}
        </p>

        <div className="flex flex-col">
          {campusResidencesData.map(({ num, text1, text2 }) => (
            <div key={text1} className="flex flex-col items-center mt-8">
              <span className="text-[28px] text-primary-text-color font-semibold leading-6">
                {num}
              </span>
              <p className="text-lg font-semibold mt-[10px]">{t(text1)}</p>
              {text2 && (
                <p className="text-lg font-semibold mt-[10px]">{t(text2)}</p>
              )}
            </div>
          ))}
        </div>
      </div>
      {/* Campus Amenities section */}
      <div className="p-[45px_0_35px] bg-[url(/images/about/bg-7.png)] bg-no-repeat bg-center bg-cover">
        <div className="w-full md:w-[90%] xl:w-full xl:max-w-[1170px] m-auto">
          <h2 className="text-center text-white text-[1.6rem] md:text-[2.25rem] leading-[1em] font-semibold">
            {t("Campus_Amenities_Title")}
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 mt-[50px] p-[0_0.7rem] md:p-0 gap-x-[20px] gap-y-[20px] md:gap-y-[40px]">
            {campusAmenitiesData.map(({ image, title }) => (
              <div
                key={title}
                className="flex flex-col gap-[20px] items-center"
              >
                <Image
                  src={image}
                  alt="pic"
                  width={376}
                  height={225}
                  className="w-full h-auto object-cover"
                />

                <span className="text-lg font-semibold text-white">
                  {t(title)}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* Campus Safety section */}
      <div className="p-[2rem_0_0] md:p-[85px_0_0] bg-white">
        <div className="w-full md:w-[90%] xl:w-full xl:max-w-[1170px] m-auto p-[0_0.7rem] md:p-0 flex flex-col md:flex-row gap-6 md:gap-[35px]">
          {/* content */}
          <div className="w-full">
            <h3 className="text-[26px] font-semibold">
              {t("Campus_Safety_Title")}
            </h3>

            <ul className="font-semibold">
              {campusSafetyData.map((safety) => (
                <li
                  key={safety}
                  className="relative text-lg before:content-[''] before:inline-block before:w-[6px] before:h-[6px] before:mr-[6px] before:rounded-full before:bg-main-bg-color before:align-[3px] mt-[18px]"
                >
                  {t(safety)}
                </li>
              ))}
            </ul>

            <h3 className="text-[26px] font-semibold mt-[30px]">
              {t("Campus_Safety_Programs_Title")}
            </h3>

            <ul className="font-semibold">
              {campusSafetyProgramsData.map((safetyProgram) => (
                <li
                  key={safetyProgram}
                  className="relative text-lg before:content-[''] before:inline-block before:w-[6px] before:h-[6px] before:mr-[6px] before:rounded-full before:bg-main-bg-color before:align-[3px] mt-[18px]"
                >
                  {t(safetyProgram)}
                </li>
              ))}
            </ul>

            <h3 className="mt-[30px] text-[26px] font-semibold">
              {t("Campus_Safety_Reporting_System_Title")}
              <p className="text-lg mt-[5px] text-right">
                <span className="inline-block w-[40px] h-[3px] mr-[10px] bg-[#dd444a] align-middle"></span>
                {t("Campus_Safety_Reporting_System_1")}
              </p>
            </h3>

            <Image
              src="/images/about/9.png"
              alt="pic"
              width={597}
              height={222}
              className="w-full h-auto object-cover"
            />
          </div>

          {/* image */}
          <Image
            src="/images/about/8.jpg"
            alt="pic"
            width={538}
            height={615}
            className="w-full md:max-w-[538px] md:max-h-[615px] h-auto object-cover"
          />
        </div>
      </div>
      {/* Stony Brook’s China Engagement section (3) */}
      <div
        className="p-[2.5rem_0_2rem] md:p-[92px_0_60px] text-[1.8rem] md:text-[40px] text-primary-text-color text-center font-semibold"
        id="section-3"
      >
        {tNavigation("China_Engagement")}
      </div>
      {/* Stony Brook’s China Engagement Content section */}
      <div className="p-[0_0_3rem] md:p-[0_0_120px] bg-[#eee]">
        <div className="w-full md:w-[90%] xl:w-full xl:max-w-[1170px] m-auto p-[1rem_0.7rem] md:p-[100px_0_0_0]">
          {chinaEngagementData.map((content) => (
            <p
              key={content}
              className="m-[18px_0] text-lg leading-9 font-semibold"
            >
              {t(content)}
            </p>
          ))}

          <Button
            className="m-[2.5rem_auto_0] md:m-[2.5rem_0_0]"
            href="https://sbiahu.ahu.edu.cn/"
            target="_blank"
          >
            {tCommon("Learn_More")}
          </Button>
        </div>
      </div>
    </div>
  );
}
