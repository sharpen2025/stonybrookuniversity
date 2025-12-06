"use client";

import { useTranslations } from "next-intl";
import FlyItem from "./FlyItem";

const OtherUSAdmittedInfo = () => {
  const t = useTranslations("FlyPage");

  return (
    <FlyItem className="mt-8">
      <FlyItem.Header header={t("Other_Us_Admitted_Info_Title")} />
      <FlyItem.Content
        content={{
          contents: [
            t("Other_Us_Admitted_Info_Content_1"),
            t("Other_Us_Admitted_Info_Content_2"),
          ],
        }}
      />
      <FlyItem.Apply applyLink="https://studyabroad.stonybrook.edu/index.cfm?FuseAction=Security.AngLogin" />
    </FlyItem>
  );
};

export default OtherUSAdmittedInfo;
