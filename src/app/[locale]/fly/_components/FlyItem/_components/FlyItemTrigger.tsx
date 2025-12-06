"use client";

import { useFlyItemContext } from "../_hooks/FlyItemContext";
import { cn } from "@/lib/utils";

interface FlyItemTriggerProps {
  triggerText: string;
  className?: string;
}

const FlyItemTrigger = ({ triggerText, className }: FlyItemTriggerProps) => {
  const { isOpen, toggle } = useFlyItemContext();

  return (
    <div
      className={cn(
        "bg-white hover:bg-main-bg-color active:bg-main-bg-color active:text-white text-center hover:text-white text-main-bg-color cursor-pointer border border-main-bg-color rounded-[0_0_14px_14px] group",
        className
      )}
      onClick={toggle}
    >
      <p
        className={cn(
          "text-lg inline-block pr-[25px] m-auto leading-12 relative after:content-[''] after:absolute after:right-0 after:top-1/2 after:-translate-y-1/2 after:w-4 after:h-4 after:bg-[url(/images/project/fly/icon-1.png)] group-hover:after:bg-[url(/images/project/fly/icon-2.png)] group-active:after:bg-[url(/images/project/fly/icon-2.png)] after:bg-no-repeat after:bg-center after:transition-transform after:duration-300",
          isOpen && "after:rotate-180",
          className
        )}
      >
        {triggerText}
      </p>
    </div>
  );
};

export default FlyItemTrigger;
