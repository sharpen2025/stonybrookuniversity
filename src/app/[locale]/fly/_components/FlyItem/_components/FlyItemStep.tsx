"use client";

import { cn } from "@/lib/utils";
import { useFlyItemContext } from "../_hooks/FlyItemContext";
import Button from "@/src/app/[locale]/_components/button";

interface FlyItemStepProps {
  className?: string;
  steps: {
    title: string;
    step: string[];
    link?: {
      href: string;
      label: string;
    };
  }[];
}

const FlyItemStep = ({ className, steps }: FlyItemStepProps) => {
  const { isOpen } = useFlyItemContext();

  if (!isOpen) return null;

  return (
    <div
      className={cn(
        "block -mt-[10px] p-[10px_1.5rem_0] border-l border-l-[#ecedee] border-r border-r-[#ecedee] border-b border-b-[#ecedee]",
        className
      )}
    >
      {steps.map(({ step, title, link }) => (
        <div
          key={title}
          className="p-[1.6rem_0_1rem] not-first:border-t not-first:border-t-[#00000026]"
        >
          <span className="text-[20px] text-main-bg-color">{title}</span>

          {step.map((s) => (
            <p key={s} className="text-lg leading-9 m-[18px_0]">
              {s}
            </p>
          ))}

          {link && (
            <Button
              href={link.href}
              target="_blank"
              className="w-fit px-5 font-semibold leading-7 h-[60px]"
            >
              {link.label}
            </Button>
          )}
        </div>
      ))}
    </div>
  );
};

export default FlyItemStep;
