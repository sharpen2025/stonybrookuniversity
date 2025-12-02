"use client";

import Button from "../../_components/button";
import { Link } from "@/src/i18n/navigation";
import { useTranslations } from "next-intl";

const FlyCtaButton = () => {
  const t = useTranslations("HomePage");

  return (
    <Button
      variant="outlinePrimary"
      className="text-base leading-14 mt-12.5"
      as={Link}
      href="/fly"
    >
      {t("FLY_CTA_Button")}
    </Button>
  );
};

export default FlyCtaButton;
