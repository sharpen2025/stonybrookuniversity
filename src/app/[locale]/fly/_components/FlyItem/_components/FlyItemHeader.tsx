"use client";

import { cn } from "@/lib/utils";

interface FlyItemHeaderProps {
  header: string;
  className?: string;
}

const FlyItemHeader = ({ header, className }: FlyItemHeaderProps) => {
  return (
    <div
      className={cn(
        "pt-[10px] md:pt-0 pb-[10px] md:pb-0 leading-8 md:leading-[50px] text-[1.25rem] text-white bg-linear-to-r from-[#900] to-[#d52027] rounded-[14px_14px_0_0] px-8",
        className
      )}
    >
      {header}
    </div>
  );
};

export default FlyItemHeader;
