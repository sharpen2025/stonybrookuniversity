"use client";

import { Link, usePathname } from "@/src/i18n/navigation";
import { useLocale } from "next-intl";
import { useSearchParams } from "next/navigation";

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
  const pathname = usePathname(); // locale 제거된 순수 경로
  const searchParams = useSearchParams();

  const query = searchParams.toString();
  const href = query ? `${pathname}?${query}` : pathname;

  return (
    <Link
      href={href}
      locale={locale === "en" ? "ko" : "en"}
      scroll={false}
      className={className}
      onClick={onClick}
    >
      {children}
    </Link>
  );
}
