"use client";

import { Link } from "@/src/i18n/navigation";
import Button from "../../_components/button";
import { useTranslations } from "next-intl";

export default function Apply() {
  const t = useTranslations("FlyChinaPage");

  return (
    <Button as={Link} href="/fly#section-2" className="font-semibold">
      {t("Apply")}
    </Button>
  );
}
