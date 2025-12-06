"use client";

import { useTranslations } from "next-intl";
import FlyItem from "./FlyItem";
import { howToApplyApplyContentData } from "../_constants";

const HowToApply = () => {
  const t = useTranslations("FlyPage");

  return (
    <>
      <div className="pb-8" id="section-2" />
      <h3 className="mt-0.5 mb-6 md:mt-17 md:mb-7.5 text-[22px]">
        {t("How_To_Apply_Title")}
      </h3>
      <FlyItem>
        <FlyItem.Header header={t("How_To_Apply_Header")} />
        <FlyItem.Content
          content={{
            contents: [
              t("How_To_Apply_Content_1"),
              t("How_To_Apply_Content_2"),
              t("How_To_Apply_Content_3"),
            ],
            list: [
              t("How_To_Apply_Content_4"),
              t("How_To_Apply_Content_5"),
              t("How_To_Apply_Content_6"),
            ],
          }}
        />
        <FlyItem.Trigger triggerText={t("How_To_Apply_Step_Trigger")} />
        <FlyItem.Step
          steps={[
            {
              title: t("How_To_Apply_Step_1_Title"),
              step: [t("How_To_Apply_Step_1_Content")],
              link: {
                href: "https://enroll.stonybrook.edu/apply/",
                label: t("How_To_Apply_Step_1_Link"),
              },
            },
            {
              title: t("How_To_Apply_Step_2_Title"),
              step: [t("How_To_Apply_Step_2_Content")],
            },
            {
              title: t("How_To_Apply_Step_3_Title"),
              step: [
                t("How_To_Apply_Step_3_Content_1"),
                t("How_To_Apply_Step_3_Content_2"),
              ],
            },
            {
              title: t("How_To_Apply_Step_4_Title"),
              step: [
                t("How_To_Apply_Step_4_Content_1"),
                t("How_To_Apply_Step_4_Content_2"),
                t("How_To_Apply_Step_4_Content_3"),
                t("How_To_Apply_Step_4_Content_4"),
                t("How_To_Apply_Step_4_Content_5"),
              ],
            },
            {
              title: t("How_To_Apply_Step_5_Title"),
              step: [
                t("How_To_Apply_Step_5_Content_1"),
                t("How_To_Apply_Step_5_Content_2"),
                t("How_To_Apply_Step_5_Content_3"),
                t("How_To_Apply_Step_5_Content_4"),
              ],
            },
            {
              title: t("How_To_Apply_Step_6_Title"),
              step: [
                t("How_To_Apply_Step_6_Content_1"),
                t("How_To_Apply_Step_6_Content_2"),
              ],
            },
            {
              title: t("How_To_Apply_Step_7_Title"),
              step: [
                t("How_To_Apply_Step_7_Content_1"),
                t("How_To_Apply_Step_7_Content_2"),
              ],
            },
            {
              title: t("How_To_Apply_Step_8_Title"),
              step: [
                t("How_To_Apply_Step_8_Content_1"),
                t("How_To_Apply_Step_8_Content_2"),
              ],
            },
            {
              title: t("How_To_Apply_Step_9_Title"),
              step: [
                t("How_To_Apply_Step_9_Content_1"),
                t("How_To_Apply_Step_9_Content_2"),
              ],
            },
            {
              title: t("How_To_Apply_Step_10_Title"),
              step: [
                t("How_To_Apply_Step_10_Content_1"),
                t("How_To_Apply_Step_10_Content_2"),
              ],
            },
            {
              title: t("How_To_Apply_Step_11_Title"),
              step: [
                t("How_To_Apply_Step_11_Content_1"),
                t("How_To_Apply_Step_11_Content_2"),
              ],
            },
            {
              title: t("How_To_Apply_Step_12_Title"),
              step: [t("How_To_Apply_Step_12_Content")],
            },
            {
              title: t("How_To_Apply_Step_13_Title"),
              step: [
                t("How_To_Apply_Step_13_Content_1"),
                t("How_To_Apply_Step_13_Content_2"),
              ],
            },
            {
              title: t("How_To_Apply_Step_14_Title"),
              step: [t("How_To_Apply_Step_14_Content")],
            },
          ]}
        />
        <FlyItem.Apply applyLink="https://www.stonybrook.edu/undergraduate-admissions/apply/fly">
          <div className="p-[2rem_1rem] md:p-[30px_30px_42px]">
            <div className="p-[1rem_1.5rem] md:p-[20px_36px] bg-[#eee] flex flex-col items-center justify-center text-lg w-full md:w-1/2 mx-auto">
              <p className="text-primary-text-color">
                {t("How_To_Apply_Apply_Content_1")}
              </p>
              <p className="text-primary-text-color">
                {t("How_To_Apply_Apply_Content_2")}
              </p>
              <ul className="mt-[20px]">
                {howToApplyApplyContentData.map((content) => (
                  <li
                    key={content}
                    className="list-none text-lg text-[#333] not-first:mt-[10px] text-center"
                  >
                    {t(content)}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </FlyItem.Apply>
      </FlyItem>
    </>
  );
};

export default HowToApply;
