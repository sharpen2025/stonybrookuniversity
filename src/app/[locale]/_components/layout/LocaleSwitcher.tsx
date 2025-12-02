"use client";

import { Link, usePathname } from "@/src/i18n/navigation";
import { useLocale } from "next-intl";
import { useSearchParams } from "next/navigation";
import { useTransition } from "react";

export default function LocaleSwitcher({
  children,
  className,
  onClick,
}: {
  children?: React.ReactNode;
  className?: string;
  onClick?: () => void;
}) {
  const locale = useLocale();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [, startTransition] = useTransition();

  const query = searchParams.toString();
  const href = query ? `${pathname}?${query}` : pathname;
  const targetLocale = locale === "en" ? "ko" : "en";

  const handleClick = () => {
    startTransition(() => {
      onClick?.();
    });
  };

  return (
    <Link
      href={href}
      locale={targetLocale}
      scroll={false}
      prefetch={false}
      className={className}
      onClick={handleClick}
    >
      {children}
    </Link>
  );
}
