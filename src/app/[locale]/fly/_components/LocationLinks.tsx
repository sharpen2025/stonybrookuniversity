"use client";

import { useTranslations } from "next-intl";
import Button from "../../_components/button";
import { Link } from "@/src/i18n/navigation";
import { flyProgramIntroLocationData } from "../_constants";

const LocationLinks = () => {
  const t = useTranslations("FlyPage");

  return (
    <>
      <div className="flex items-center mb-[45px] gap-x-[40px]">
        {flyProgramIntroLocationData.map(({ label, href }) => (
          <Link
            key={label}
            href={href}
            className="block text-lg p-[5px_0] text-[#900] border-b border-b-[#990000] leading-5"
          >
            {t(label)}
          </Link>
        ))}
      </div>
      <Button as={Link} href="/fly#section-1" className="font-semibold">
        {t("Fly_Program_Intro_Location_Apply_Button")}
      </Button>
    </>
  );
};

export default LocationLinks;
