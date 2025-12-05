import { Messages } from "next-intl";

export type ContactItem = {
  title: keyof Messages["ContactPage"];
  tel: { key: keyof Messages["ContactPage"]; value: string };
  email: { key: keyof Messages["ContactPage"]; value: string };
  wechat: { key: keyof Messages["ContactPage"]; value: string };
};

export const contactData: ContactItem[] = [
  {
    title: "For_Questions_About_FLY",
    tel: { key: "Tel", value: "+86 13127782834" },
    email: { key: "Email", value: "flyiap@stonybrook.edu" },
    wechat: { key: "WeChat", value: "sbuflyshanghai" },
  },
  {
    title: "For_Questions_About_Admissions",
    tel: { key: "Tel", value: "+1-631-632-6868" },
    email: { key: "Email", value: "enrollintl@stonybrook.edu" },
    wechat: { key: "WeChat", value: "sbuintladmissions" },
  },
];
