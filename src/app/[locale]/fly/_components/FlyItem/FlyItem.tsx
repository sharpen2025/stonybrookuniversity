"use client";

import { PropsWithChildren, useState } from "react";

import { cn } from "@/lib/utils";

import { FlyItemContext } from "./_hooks/FlyItemContext";
import FlyItemHeader from "./_components/FlyItemHeader";
import FlyItemContent from "./_components/FlyItemContent";
import FlyItemStep from "./_components/FlyItemStep";
import FlyItemTrigger from "./_components/FlyItemTrigger";
import FlyItemApply from "./_components/FlyItemApply";

interface FlyItemProps {
  defaultOpen?: boolean;
  isOpen?: boolean;
  onToggle?: () => void;
  className?: string;
}

const FlyItem = ({
  children,
  defaultOpen = false,
  isOpen: controlledIsOpen,
  onToggle,
  className = "",
}: PropsWithChildren<FlyItemProps>) => {
  const [internalIsOpen, setInternalIsOpen] = useState(defaultOpen);

  const isOpen =
    controlledIsOpen !== undefined ? controlledIsOpen : internalIsOpen;
  const toggle = onToggle || (() => setInternalIsOpen(!internalIsOpen));

  return (
    <FlyItemContext.Provider value={{ isOpen, toggle }}>
      <div
        className={cn(
          "font-bitter font-semibold pb-[30px] bg-[#f9fafb]",
          className
        )}
      >
        {children}
      </div>
    </FlyItemContext.Provider>
  );
};

FlyItem.Header = FlyItemHeader;
FlyItem.Content = FlyItemContent;
FlyItem.Trigger = FlyItemTrigger;
FlyItem.Step = FlyItemStep;
FlyItem.Apply = FlyItemApply;

export default FlyItem;
