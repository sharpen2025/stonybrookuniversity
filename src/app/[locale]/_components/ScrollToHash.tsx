"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

export default function ScrollToHash() {
  const pathname = usePathname();
  const prevPathnameRef = useRef<string | null>(null);

  useEffect(() => {
    const isPageChange =
      prevPathnameRef.current !== null && prevPathnameRef.current !== pathname;

    if (isPageChange || prevPathnameRef.current === null) {
      const hash = window.location.hash;

      if (hash) {
        const el = document.querySelector(hash);
        if (el) {
          setTimeout(() => {
            el.scrollIntoView({ behavior: "smooth", block: "start" });
          }, 100);
        }
      }
    }

    // 현재 pathname 저장
    prevPathnameRef.current = pathname;
  }, [pathname]);

  return null;
}
