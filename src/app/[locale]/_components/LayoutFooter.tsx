"use client";

import { cn } from "@/lib/utils";
import Image from "next/image";
import { footerData, footerSocialData } from "./constants";
import { useTranslations } from "next-intl";
import Link from "next/link";

const LayoutFooter = () => {
  const t = useTranslations("Footer");

  return (
    <footer className="bg-[#111]">
      <div
        className={cn(
          // w-main
          "p-[1.2rem_0.7rem] md:p-[1.8rem_0_0] w-full md:w-[90%] xl:w-[1170px]",
          "text-white text-center m-auto"
        )}
      >
        <div className="block w-[162px] m-[0_auto_1.5rem]">
          <Image
            src="/images/footer/logo.png"
            width={162}
            height={133.7}
            alt="footer logo"
            className="w-full h-auto object-cover"
          />
        </div>

        <ul className="flex justify-between items-center md:justify-center">
          {footerData.map(({ label, href }) => (
            <li
              key={`footer-${label}`}
              className={cn(
                "list-none group",
                "not-first:border-l not-first:border-l-white",
                "grow md:grow-0"
              )}
            >
              <Link
                href={href}
                className={cn(
                  "block text-white font-bold font-bitter",
                  "px-[15px] md:px-[20px]",
                  "group-first:px-0 group-first:pr-[15px] group-first:md:pr-[20px]",
                  "text-sm md:text-[16px]"
                )}
              >
                {t(label)}
              </Link>
            </li>
          ))}
        </ul>

        <h3 className="font-bitter mt-[20px] font-bold text-sm md:text-base">
          {t("Follow_us")}
        </h3>

        <div className="flex justify-center items-center mt-[20px] gap-[20px]">
          {footerSocialData.map(({ icon, href }) => (
            <a href={href} target="_blank" key={`footer-social-${icon}`}>
              <Image src={icon} width={32} height={32} alt="icon" />
            </a>
          ))}
        </div>

        {/*  */}
        <div className="p-[20px_1.5rem] md:p-[30px_0] text-center text-white text-sm md:text-base font-bitter font-bold">
          版权所属 美国石溪大学2025 京ICP备14059835号-26
        </div>
      </div>
    </footer>
  );
};

export default LayoutFooter;
