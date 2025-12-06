"use client";

import { cn } from "@/lib/utils";
import Button from "@/src/app/[locale]/_components/button";
import { useTranslations } from "next-intl";
import { PropsWithChildren } from "react";

interface FlyItemApplyProps {
  applyLink: string;
  className?: string;
}

const FlyItemApply = ({
  applyLink,
  className,
  children,
}: PropsWithChildren<FlyItemApplyProps>) => {
  const tCommon = useTranslations("Common");

  return (
    <div className={cn(className)}>
      {children}

      <Button
        href={applyLink}
        target="_blank"
        variant="outline"
        className="font-semibold"
      >
        {tCommon("Apply")}
      </Button>
    </div>
  );
};

export default FlyItemApply;
