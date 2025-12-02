"use client";

import { ReactNode, useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import LayoutHeader from "./LayoutHeader";
import LayoutNav from "./LayoutNav";
import LayoutFooter from "./LayoutFooter";

interface Props {
  children: ReactNode;
}

export default function Layout({ children }: Props) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleToggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const handleCloseMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  useEffect(() => {
    const handleOverflow = () => {
      // PC 화면(768px 이상)에서는 overflow를 적용하지 않음
      if (window.innerWidth >= 768) {
        document.body.style.overflow = "";
        return;
      }

      if (isMobileMenuOpen) {
        document.body.style.overflow = "hidden";
      } else {
        document.body.style.overflow = "";
      }
    };

    handleOverflow();

    window.addEventListener("resize", handleOverflow);
    return () => {
      window.removeEventListener("resize", handleOverflow);
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  return (
    <>
      {/* header */}
      <LayoutHeader
        handleToggleMobileMenu={handleToggleMobileMenu}
        isMobileMenuOpen={isMobileMenuOpen}
      />

      {/* navigation */}
      <LayoutNav
        isMobileMenuOpen={isMobileMenuOpen}
        onCloseMobileMenu={handleCloseMobileMenu}
      />

      {children}
      <div
        className={cn(
          isMobileMenuOpen ? "block" : "hidden",
          "z-20 fixed left-0 top-0 w-full h-full bg-[#00000080]",
          "md:hidden"
        )}
      />
      {/* footer */}
      <LayoutFooter />
    </>
  );
}
