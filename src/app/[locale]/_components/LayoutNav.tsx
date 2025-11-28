"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import LocaleSwitcher from "./LocaleSwitcher";
import { navData, NavItem } from "./constants";
import { cn } from "@/lib/utils";

const SUPPORTED_LOCALES = ["ko", "en"] as const;
const mobileChildArrowClass =
  "bg-[url(/images/header/icon-1.png)] bg-position-[calc(100%-1.5rem)_center] bg-size-[1rem] bg-no-repeat pr-12";
const mobileBorderBottomClass = "border-b border-[#a2181e]";

const stripLocaleFromPath = (path: string): string => {
  if (!path) return "/";

  const localePattern = new RegExp(
    `^/(${SUPPORTED_LOCALES.join("|")})(?=/|$)`,
    "i"
  );

  if (!localePattern.test(path)) {
    return path;
  }

  const stripped = path.replace(localePattern, "");
  return stripped === "" ? "/" : stripped;
};

interface Props {
  isMobileMenuOpen: boolean;
  onCloseMobileMenu?: () => void;
}

export default function LayoutNav({
  isMobileMenuOpen,
  onCloseMobileMenu,
}: Props) {
  const t = useTranslations("Navigation");
  const pathname = usePathname();
  const normalizedPathname = stripLocaleFromPath(pathname);
  const [openSubmenus, setOpenSubmenus] = useState<Set<string>>(new Set());
  const [manuallyClosedSubmenus, setManuallyClosedSubmenus] = useState<
    Set<string>
  >(new Set());
  const [isMobileView, setIsMobileView] = useState(false);
  const prevMobileMenuOpenRef = useRef(false);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const updateView = () => {
      setIsMobileView(window.innerWidth < 768);
    };

    updateView();
    window.addEventListener("resize", updateView);
    return () => window.removeEventListener("resize", updateView);
  }, []);

  const toggleSubmenu = (label: string) => {
    setOpenSubmenus((prev) => {
      const next = new Set(prev);
      const isClosing = next.has(label);

      if (isClosing) {
        next.delete(label);
      } else {
        next.add(label);
      }

      // manuallyClosedSubmenus를 동시에 업데이트
      setManuallyClosedSubmenus((closed) => {
        const updated = new Set(closed);
        if (isClosing) {
          updated.add(label);
        } else {
          updated.delete(label);
        }
        return updated;
      });

      return next;
    });
  };

  const handleNavLinkClick = () => {
    if (isMobileView && isMobileMenuOpen) {
      onCloseMobileMenu?.();
      setOpenSubmenus(new Set());
      setManuallyClosedSubmenus(new Set());
      prevMobileMenuOpenRef.current = false;
    }
  };

  // href에서 경로 부분만 추출 (query string 제거)
  const getPathFromHref = (href?: string): string => {
    if (!href) return "";
    // query string이나 hash 제거
    let path = href.split("?")[0].split("#")[0];
    // 상대 경로인 경우 부모 경로와 결합
    if (!path.startsWith("/")) {
      path = `/${path}`;
    }
    path = path.replace(/\/+$/, "");
    if (path === "") return "/";
    return path;
  };

  const matchesPathname = useCallback(
    (targetPath?: string) => {
      if (!targetPath) return false;
      if (normalizedPathname === targetPath) return true;
      if (targetPath !== "/" && normalizedPathname.startsWith(`${targetPath}/`))
        return true;
      return false;
    },
    [normalizedPathname]
  );

  const isActive = useCallback(
    (href?: string) => {
      const hrefPath = getPathFromHref(href);
      return matchesPathname(hrefPath);
    },
    [matchesPathname]
  );

  // 모든 하위 항목의 경로를 재귀적으로 수집
  const getAllChildPaths = (item: NavItem): string[] => {
    const paths: string[] = [];

    if (item.children) {
      for (const child of item.children) {
        if (child.href) {
          const childPath = getPathFromHref(child.href);
          paths.push(childPath);
        }

        if (child.children) {
          for (const grandChild of child.children) {
            if (grandChild.href) {
              const grandChildPath = getPathFromHref(grandChild.href);
              paths.push(grandChildPath);
            }
          }
        }
      }
    }

    return paths;
  };

  const hasActiveGrandChild = useCallback(
    (child: NavItem): boolean => {
      if (!child.children) return false;
      return child.children.some((grandChild) => isActive(grandChild.href));
    },
    [isActive]
  );

  // 모바일 메뉴가 열릴 때 자동으로 열어야 하는 항목 계산
  const autoOpenSubmenus = useMemo(() => {
    if (typeof window === "undefined") return new Set<string>();

    const isMobile = window.innerWidth < 768;
    if (!isMobile || !isMobileMenuOpen) return new Set<string>();

    const toOpen = new Set<string>();
    for (const item of navData) {
      if (!item.children) continue;
      for (const child of item.children) {
        if (
          hasActiveGrandChild(child) &&
          !manuallyClosedSubmenus.has(child.label)
        ) {
          toOpen.add(child.label);
        }
      }
    }
    return toOpen;
  }, [isMobileMenuOpen, hasActiveGrandChild, manuallyClosedSubmenus]);

  // 모바일 메뉴가 처음 열릴 때만 자동으로 열기
  useEffect(() => {
    if (typeof window === "undefined") return;

    const isMobile = window.innerWidth < 768;
    if (!isMobile || !isMobileMenuOpen) {
      prevMobileMenuOpenRef.current = false;
      return;
    }

    // 메뉴가 이미 열려있었으면 리턴
    if (prevMobileMenuOpenRef.current) return;

    // 자동으로 열어야 하는 항목이 있으면 상태 업데이트
    // setTimeout을 사용하여 비동기로 처리하여 린터 경고 해결
    if (autoOpenSubmenus.size > 0) {
      setTimeout(() => {
        setOpenSubmenus(autoOpenSubmenus);
      }, 0);
    }

    prevMobileMenuOpenRef.current = true;
  }, [isMobileMenuOpen, autoOpenSubmenus]);

  // effectiveOpenSubmenus는 openSubmenus를 그대로 사용
  const effectiveOpenSubmenus = openSubmenus;

  // 1뎁스 항목이 활성화되어 있는지 확인
  const isParentActive = (item: NavItem): boolean => {
    const parentPath = getPathFromHref(item.href);

    if (matchesPathname(parentPath)) {
      return true;
    }

    if (!item.children) {
      return false;
    }

    const allChildPaths = getAllChildPaths(item);
    return allChildPaths.some((childPath) => matchesPathname(childPath));
  };

  // 데스크톱 메뉴 아이템 렌더링
  const renderDesktopItem = (item: NavItem, isLast: boolean = false) => {
    const hasChildren = item.children && item.children.length > 0;
    const isSubmenuOpen = isMobileView && openSubmenus.has(item.label);
    const parentActive = isParentActive(item);

    if (item.isLocaleToggle) {
      return (
        <li
          key={item.label}
          className={cn(
            "relative group/parent cursor-pointer",
            isLast && "absolute right-0"
          )}
        >
          <LocaleSwitcher
            className={cn(
              "relative box-border flex items-center justify-center text-white font-bold bg-[#111] cursor-pointer",
              "px-[60px] h-[80px] text-base",
              "lg:h-[90px] lg:px-[60px] lg:text-lg",
              "xl:px-[75px]",
              "hover:bg-[#a5160e]",
              isLast && "bg-[#111] text-[#c1bcb6]"
            )}
            onClick={handleNavLinkClick}
          >
            {t(item.label)}
          </LocaleSwitcher>
        </li>
      );
    }

    return (
      <li key={item.label} className="relative group/parent cursor-pointer">
        {item.href ? (
          <Link
            href={item.href}
            onClick={handleNavLinkClick}
            className={cn(
              "relative box-border flex items-center justify-center text-white font-bold cursor-pointer",
              "px-[30px] h-[80px] text-base",
              "lg:h-[90px] lg:px-[60px] lg:text-base",
              "xl:px-[75px] xl:text-lg",
              "hover:bg-[#a5160e]",
              parentActive && "bg-[#a5160e]"
            )}
          >
            {t(item.label)}
          </Link>
        ) : (
          <button
            onClick={() => hasChildren && toggleSubmenu(item.label)}
            className={cn(
              "relative box-border flex items-center justify-center text-white font-bold w-full cursor-pointer",
              "px-[30px] h-[80px] text-base",
              "lg:h-[90px] lg:px-[60px] lg:text-base",
              "xl:px-[75px] xl:text-lg",
              "hover:bg-[#a5160e]",
              parentActive && "bg-[#a5160e]"
            )}
          >
            {t(item.label)}
          </button>
        )}

        {hasChildren && (
          <ul
            className={cn(
              "z-10 absolute left-0 w-full hidden",
              "top-[80px] lg:top-[90px]",
              "group-hover/parent:block",
              isSubmenuOpen && "block"
            )}
          >
            {item.children!.map((child) => {
              const childHasChildren =
                child.children && child.children.length > 0;
              const childSubmenuOpen =
                isMobileView && openSubmenus.has(child.label);
              const childActive = hasActiveGrandChild(child);

              return (
                <li
                  key={child.label}
                  className="relative group/child cursor-pointer"
                >
                  {child.href ? (
                    <Link
                      href={child.href}
                      onClick={handleNavLinkClick}
                      className={cn(
                        "block leading-[49px] text-white bg-[#414141] text-center font-bold cursor-pointer",
                        "hover:bg-[#030100]",
                        childActive && "bg-[#030100]",
                        childHasChildren &&
                          "bg-[url(/images/header/icon-1.png)] bg-no-repeat bg-size-[12px] bg-position-[calc(100%-20px)_center]"
                      )}
                    >
                      {t(child.label)}
                    </Link>
                  ) : (
                    <button
                      onClick={() =>
                        childHasChildren && toggleSubmenu(child.label)
                      }
                      className={cn(
                        "block w-full leading-[49px] text-white bg-[#414141] text-center font-bold cursor-pointer",
                        "hover:bg-[#030100]",
                        childHasChildren &&
                          "bg-[url(/images/header/icon-1.png)] bg-no-repeat bg-size-[12px] bg-position-[calc(100%-20px)_center]"
                      )}
                    >
                      {t(child.label)}
                    </button>
                  )}

                  {childHasChildren && (
                    <ul
                      className={cn(
                        "z-10 absolute left-full top-0 w-full hidden",
                        "group-hover/child:block",
                        childSubmenuOpen && "block"
                      )}
                    >
                      {child.children!.map((grandChild) => {
                        const grandChildActive = isActive(grandChild.href);
                        return (
                          <li key={grandChild.label} className="cursor-pointer">
                            <Link
                              href={grandChild.href || "#"}
                              onClick={handleNavLinkClick}
                              className={cn(
                                "block leading-[49px] text-white bg-[#414141] text-center font-bold cursor-pointer",
                                "hover:bg-[#030100]",
                                grandChildActive && "bg-[#030100]"
                              )}
                            >
                              {t(grandChild.label)}
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </li>
    );
  };

  // 모바일 메뉴 아이템 렌더링
  const renderMobileItem = (item: NavItem) => {
    const hasChildren = item.children && item.children.length > 0;
    const active = isParentActive(item);

    if (item.isLocaleToggle) {
      return (
        <li key={item.label} className="relative w-full cursor-pointer">
          <LocaleSwitcher
            className={cn(
              "flex justify-between items-center bg-[#111] cursor-pointer",
              "px-6 py-4 h-auto leading-6 text-base font-bold text-white"
            )}
            onClick={handleNavLinkClick}
          >
            {t(item.label)}
          </LocaleSwitcher>
        </li>
      );
    }

    return (
      <li key={item.label} className="relative cursor-pointer">
        {item.href ? (
          <Link
            href={item.href}
            onClick={handleNavLinkClick}
            className={cn(
              "flex justify-between items-center cursor-pointer",
              "px-6 py-4 h-auto leading-6 text-base font-bold text-white",
              "border-t border-[#a2181e] first:border-t-0",
              !hasChildren && mobileBorderBottomClass,
              active && "bg-[#a0161b]"
            )}
          >
            {t(item.label)}
          </Link>
        ) : (
          <button
            onClick={() => hasChildren && toggleSubmenu(item.label)}
            className={cn(
              "flex justify-between items-center w-full cursor-pointer",
              "px-6 py-4 h-auto leading-6 text-base font-bold text-white",
              "border-t border-[#a2181e] first:border-t-0",
              !hasChildren && mobileBorderBottomClass,
              active && "bg-[#a0161b]"
            )}
          >
            {t(item.label)}
          </button>
        )}

        {hasChildren && (
          <ul className="block">
            {item.children!.map((child) => {
              const childHasChildren =
                child.children && child.children.length > 0;
              const childSubmenuOpen = effectiveOpenSubmenus.has(child.label);
              const childActive = hasActiveGrandChild(child);

              return (
                <li key={child.label} className="relative cursor-pointer">
                  {child.href ? (
                    <Link
                      href={child.href}
                      onClick={(e) => {
                        if (childHasChildren) {
                          e.preventDefault();
                          toggleSubmenu(child.label);
                        } else {
                          handleNavLinkClick();
                        }
                      }}
                      className={cn(
                        "block pl-12 text-left leading-[49px] text-white bg-[#b51b21] cursor-pointer",
                        "border-t border-[#a2181e] first:border-t-0",
                        "font-bold",
                        mobileBorderBottomClass,
                        childHasChildren && mobileChildArrowClass,
                        childActive && "bg-[#a0161b]"
                      )}
                    >
                      {t(child.label)}
                    </Link>
                  ) : (
                    <button
                      onClick={() =>
                        childHasChildren && toggleSubmenu(child.label)
                      }
                      className={cn(
                        "block w-full pl-12 text-left leading-[49px] text-white bg-[#b51b21] cursor-pointer",
                        "border-t border-[#a2181e] first:border-t-0",
                        "font-bold",
                        mobileBorderBottomClass,
                        childHasChildren && mobileChildArrowClass,
                        childActive && "bg-[#a0161b]"
                      )}
                    >
                      {t(child.label)}
                    </button>
                  )}

                  {childHasChildren && (
                    <ul className={cn(childSubmenuOpen ? "block" : "hidden")}>
                      {child.children!.map((grandChild) => {
                        const grandChildActive = isActive(grandChild.href);
                        return (
                          <li key={grandChild.label} className="cursor-pointer">
                            <Link
                              href={grandChild.href || "#"}
                              onClick={handleNavLinkClick}
                              className={cn(
                                "block pl-[4.5rem] text-left leading-[49px] text-white bg-[#b51b21] cursor-pointer",
                                "border-t border-[#a2181e] first:border-t-0",
                                "font-bold",
                                mobileBorderBottomClass,
                                grandChildActive && "bg-[#a0161b]"
                              )}
                            >
                              {t(grandChild.label)}
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </li>
    );
  };

  return (
    <nav
      className={cn(
        "z-30 sticky left-0 top-0 bg-[#7b1a12]",
        "font-['Barlow_Semi_Condensed',sans-serif]",
        "md:h-[80px] lg:h-[90px]"
      )}
    >
      {/* 모바일 메뉴 */}
      <ul
        className={cn(
          "absolute left-0 right-0 top-[64px] z-20",
          "bg-[#b51b21] border-t border-[#dedede]",
          "box-border",
          isMobileMenuOpen ? "block" : "hidden",
          "md:hidden"
        )}
        style={{
          WebkitOverflowScrolling: "touch",
          touchAction: "pan-y",
          WebkitTransform: "translate3d(0, 0, 0)",
          position: "fixed",
          overflowY: "scroll",
          height: "calc(100dvh - 64px)",
        }}
      >
        {navData.map((item) => renderMobileItem(item))}
      </ul>

      {/* 데스크톱 메뉴 */}
      <div className="hidden md:block box-border w-full md:w-[90%] xl:w-[1170px] md:mx-auto">
        <ul className="relative flex items-center">
          {navData.map((item, idx) =>
            renderDesktopItem(
              item,
              idx === navData.length - 1 && item.isLocaleToggle
            )
          )}
        </ul>
      </div>
    </nav>
  );
}
