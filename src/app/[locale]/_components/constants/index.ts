import { Messages } from "next-intl";

export type NavItem = {
  label: keyof Messages["Navigation"];
  href?: string;
  children?: NavItem[];
  isLocaleToggle?: boolean;
};

export const navData: NavItem[] = [
  {
    label: "Home",
    href: "/",
  },
  {
    label: "About_SBU",
    href: "/about",
    children: [
      { label: "Overview_History", href: "/about/?section=1" },
      { label: "Facts_Rankings", href: "/about/?section=2" },
      { label: "China_Engagement", href: "/about/?section=3" },
    ],
  },
  {
    label: "FLY_Program",
    href: "/fly",
    children: [
      { label: "About_FLY", href: "/fly/?section=1" },
      {
        label: "FLY_Program",
        children: [
          { label: "FLY@CHINA", href: "china" },
          { label: "FLY@KOREA", href: "korea" },
          { label: "FLY@ITALY", href: "italy" },
        ],
      },
      {
        label: "How_to_Apply",
        href: "/fly?section=2",
      },
    ],
  },
  {
    label: "Contact_us",
    href: "/contact",
  },
  {
    // Intl_navigation → locale 토글하게 쓰이는 특수 메뉴
    label: "Intl_navigation",
    isLocaleToggle: true,
  },
];
