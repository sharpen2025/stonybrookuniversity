"use client";

import { ComponentPropsWithoutRef, ElementType, ReactNode } from "react";
import { cn } from "@/lib/utils";
import { cva } from "class-variance-authority";
import Image from "next/image";

const buttonVariants = cva("font-medium cursor-pointer font-bitter", {
  variants: {
    variant: {
      default:
        "flex items-center justify-center w-[240px] leading-15 bg-main-bg-color text-white",
      outline:
        "flex items-center justify-center w-[216px] h-[46px] mx-auto text-lg text-primary-text-color text-center border-2 border-main-bg-color rounded-none hover:bg-main-bg-color hover:text-white bg-[url(/images/fly/arrow.png)] hover:bg-[url(/images/fly/arrow-active.png)] bg-no-repeat [background-position:180px_center] bg-[length:10px] bg-white",
      outlineWhite:
        "flex items-center justify-center w-[176px] h-[44px] mx-auto text-lg text-white text-center border-1 border-white rounded-none font-bold",
      outlinePrimary:
        "flex items-center justify-center w-[258px] h-[60px] mx-auto text-lg text-[#900] text-center border-2 border-[#990000] rounded-none font-bold bg-white",
    },
  },
  defaultVariants: {
    variant: "default",
  },
});

type ButtonProps<T extends ElementType = "a"> = {
  as?: T;
  children: ReactNode;
  className?: string;
  variant?: "default" | "outline" | "outlineWhite" | "outlinePrimary";
} & ComponentPropsWithoutRef<T>;

export default function Button<T extends ElementType = "a">({
  as,
  children,
  className,
  variant = "default",
  ...props
}: ButtonProps<T>) {
  const Component = as || "a";

  return (
    <Component
      className={cn(buttonVariants({ variant }), className)}
      {...props}
    >
      {children}

      {variant === "default" && (
        <Image
          width={16}
          height={16}
          src="/images/header/icon-1.png"
          alt="icon"
          className="block w-4 ml-[10px] text-lg text-white"
        />
      )}
    </Component>
  );
}
