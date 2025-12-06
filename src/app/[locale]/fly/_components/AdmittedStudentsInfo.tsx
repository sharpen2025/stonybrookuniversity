"use client";

import { useTranslations } from "next-intl";
import FlyItem from "./FlyItem";
import { admittedStudentsInfoApplyContentData } from "../_constants";
import Button from "../../_components/button";

const AdmittedStudentsInfo = () => {
  const t = useTranslations("FlyPage");

  return (
    <FlyItem className="mt-8">
      <FlyItem.Header header={t("Students_Admitted_To_Stony_Brook_Title")} />
      <FlyItem.Content
        content={{
          contents: [
            t("Students_Admitted_To_Stony_Brook_Content_1"),
            t("Students_Admitted_To_Stony_Brook_Content_2"),
          ],
        }}
      />
      <FlyItem.Apply applyLink="https://studyabroad.stonybrook.edu/index.cfm?FuseAction=Students.AngApply&Program_ID=10218">
        <>
          <Button
            variant="outline"
            className="w-[280px] px-5 font-semibold leading-7 h-[46px] bg-position-[250px_center]"
            href="https://www.stonybrook.edu/commcms/studyabroad/fly/program/locations.php"
            target="_blank"
          >
            {t("Students_Admitted_To_Stony_Brook_Apply_Content_Link_Label")}
          </Button>

          <div className="p-[2rem_1rem] md:p-[30px_30px_42px]">
            <div className="p-[1rem_1.5rem] md:p-[20px_36px] bg-[#eee] flex flex-col items-center justify-center text-lg w-full md:w-1/2 mx-auto">
              <p className="text-primary-text-color">
                {t("Students_Admitted_To_Stony_Brook_Apply_Content_1")}
              </p>
              <p className="text-primary-text-color">
                {t("Students_Admitted_To_Stony_Brook_Apply_Content_2")}
              </p>
              <ul className="mt-[20px]">
                {admittedStudentsInfoApplyContentData.map((content) => (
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
        </>
      </FlyItem.Apply>
    </FlyItem>
  );
};

export default AdmittedStudentsInfo;
