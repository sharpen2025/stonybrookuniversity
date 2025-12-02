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
    icon: "/images/footer/wechat.svg",
    href: "https://mp.weixin.qq.com/s/Opb8bbocVBOvu42IFRn6Aw?scene=1",
  },
  {
    icon: "/images/footer/xiaohongshu.svg",
    href: "https://www.xiaohongshu.com/user/profile/623065ab0000000021024a44?xsec_token=YBqBbofYsnFb-cRyZX3fqd42kp9v8vECFspP_UaoKXEgg=&xsec_source=app_share&xhsshare=CopyLink&appuid=623065ab0000000021024a44&apptime=1753330977&share_id=20c03de326b64aed9d1ecbfcb963648b",
  },
];
