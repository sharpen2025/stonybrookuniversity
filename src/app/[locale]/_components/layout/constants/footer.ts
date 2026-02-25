import { Messages } from "next-intl";

export type FooterItem = {
  label: keyof Messages["Footer"];
  href: string;
};

export const footerData: FooterItem[] = [
  {
    label: "About_SBU",
    href: "/about",
  },
  {
    label: "FLY_Program",
    href: "/fly",
  },
  {
    label: "Contact_Us",
    href: "/contact",
  },
];

export const footerSocialData = [
  {
    icon: "/images/footer/instagram.svg",
    href: "https://www.instagram.com/stonybrook_kr/",
  },
  {
    icon: "/images/footer/naver.svg",
    href: "https://blog.naver.com/stonybrook_kr",
  },
];
