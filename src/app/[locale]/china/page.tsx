import { Metadata } from "next";
import { Locale } from "next-intl";
import { getTranslations } from "next-intl/server";
import Button from "../_components/button";
import {
  applicationRequirementsData,
  programCostData,
  programOverviewData,
} from "./_constant";
import { cn } from "@/lib/utils";
import FlyWrapper from "../_components/FlyWrapper";
import Apply from "./_components/Apply";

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
  const t = await getTranslations("FlyChinaPage");
  const tCommon = await getTranslations("Common");

  return (
    <FlyWrapper
      title={t("Fly_China_Title")}
      image="/images/project/fly/banner-1.jpg"
    >
      <p className="text-lg leading-9 m-[18px_0]">{t("Fly_China_Intro_1")}</p>
      <p className="text-lg leading-9 m-[18px_0]">{t("Fly_China_Intro_2")}</p>
      <p className="text-lg leading-9 m-[18px_0]">{t("Fly_China_Intro_3")}</p>

      <Button
        className="font-semibold"
        href="https://www.stonybrook.edu/commcms/studyabroad/fly/locations/china.php#ProgramDetails"
        target="_blank"
      >
        {tCommon("Learn_More")}
      </Button>

      {/* Program Overview section */}
      <div className="mt-8 md:mt-[60px] p-[10px] border border-main-bg-color">
        <table className="w-full border-collapse border-spacing-0.5">
          <tbody>
            {programOverviewData.map(({ title, children }) => {
              const isChildrenArray = Array.isArray(children);

              return (
                <tr key={title} className="odd:bg-[#e3e3e3] bg-[#f0f0f0]">
                  <td className="min-w-24 md:p-[20px_30px_20px_36px] text-center md:text-left border-r border-r-[#bbbbbb] text-lg max-w-[246.5px]">
                    <p className="md:min-w-[180px] p-[1rem_0.2rem]">
                      {t(title)}
                    </p>
                  </td>

                  <td className="p-[1rem_0.5rem] md:p-[20px_30px] text-lg">
                    {isChildrenArray ? (
                      <ul className="ml-[30px]">
                        {children.map((content) => (
                          <li
                            key={content}
                            className="not-first:mt-[10px] text-lg list-disc"
                          >
                            {t(content)}
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p>{t(children)}</p>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Application Requirements section */}
      <h3 className="mt-8 md:mt-[65px] text-[22px] text-primary-text-color">
        {t("Application_Requirements_Title")}
      </h3>
      <div className="p-[10px] border border-main-bg-color mt-[20px]">
        <table className="w-full border-collapse border-spacing-0.5">
          <thead>
            <tr className="bg-main-bg-color text-white text-lg">
              {applicationRequirementsData.header.map((header, i) => (
                <th
                  key={header}
                  className={cn(
                    "p-[20px_10px] md:p-[20px_30px_20px_36px] text-left",
                    i === 0 && "border-r border-r-[#bbbbbb]"
                  )}
                  colSpan={i === 1 ? 2 : undefined}
                >
                  {t(header)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {applicationRequirementsData.body.map(({ title, rows, sup }) => {
              const isRowsArray = Array.isArray(rows);

              return (
                <tr key={title} className="odd:bg-[#e3e3e3] bg-[#f0f0f0]">
                  <td className="p-[1rem_0.2rem] md:p-[20px_30px_20px_36px] text-center md:text-left text-lg max-w-[246.5px] border-r border-r-[#bbbbbb]">
                    <p className="min-w-24 md:min-w-[180px]">
                      {t(title)}&nbsp;
                      {sup && <sup>{sup}</sup>}
                    </p>
                  </td>

                  {isRowsArray ? (
                    rows.map(({ title, value }, i) => (
                      <td
                        key={title}
                        className="p-[1rem_0.5rem] md:p-[20px_30px_20px_36px] text-lg w-full md:w-[50%] block md:table-cell"
                      >
                        <div
                          className={cn("mb-[20px] text-primary-text-color")}
                        >
                          {t(title)}
                        </div>
                        {value.map((content) => (
                          <p
                            key={content}
                            className="not-first:mt-[6px] text-lg before:content-[''] before:inline-block before:w-[6px] before:h-[6px] before:mr-[6px] before:rounded-full before:bg-main-bg-color before:align-[3px]"
                          >
                            {t(content)}
                          </p>
                        ))}
                      </td>
                    ))
                  ) : (
                    <td
                      className="w-full p-[1rem_0.5rem] md:p-[20px_30px_20px_36px] text-lg"
                      colSpan={2}
                    >
                      {t(rows)}
                    </td>
                  )}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <div className="text-base mt-[10px] text-[#808080]">
        <sup>1</sup>
        {t("Application_Requirements_Tips")}
      </div>

      {/* End-Time section */}
      <div className="mb-8 md:mb-[80px] mt-[15px]">
        <p className="text-lg leading-9">{t("End_Time")}</p>
      </div>

      {/* Program Cost section */}
      <h3 className="text-[22px] text-primary-text-color">
        {t("Program_Cost_Title")}
      </h3>
      <p className="text-lg leading-9 m-[18px_0]">
        {t("Program_Cost_Intro_1")}
      </p>
      <p className="text-lg leading-9 m-[18px_0]">
        {t("Program_Cost_Intro_2")}
      </p>
      <table className="w-full border-collapse border border-[#80130c]">
        <thead>
          <tr>
            <th className="border border-[#333333] p-[20px_30px]"></th>
            {programCostData.header.map((header) => (
              <th
                key={header}
                className="border border-[#333333] p-[20px_30px] text-lg text-primary-text-color text-left"
              >
                {t(header)}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {programCostData.body.map(({ title, rows }) => (
            <tr key={title} className="last:bg-[#D5D0C0]">
              <td className="border border-[#333333] text-left p-[1rem_0.5rem] md:p-[20px_30px] text-lg text-primary-text-color">
                {t(title)}
              </td>
              {rows.map((row, i) => (
                <td
                  key={`${title}-${i}`}
                  className="border border-[#333333] p-[1rem_0.5rem] md:p-[20px_30px] text-base md:text-lg"
                >
                  {row}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <p className="m-[18px_0] text-lg leading-9">
        {t("Program_Cost_Disclaimer_1")}
      </p>
      <div className="flex items-center mb-[45px]">
        <a
          href="https://studyabroad.stonybrook.edu/index.cfm?FuseAction=Programs.BudgetSheetsTerm=FallgProgram ID=10219"
          target="_blank"
          className="block text-lg p-[5px_0] text-[#900] border-b border-b-[#990000] leading-5"
        >
          {t("Program_Cost_Disclaimer_2")}
        </a>
      </div>
      <Apply />
    </FlyWrapper>
  );
}
