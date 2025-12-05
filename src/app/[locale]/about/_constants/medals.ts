import { Messages } from "next-intl";

export type MedalsItem = {
  title: keyof Messages["AboutPage"];
  image: string;
  isBig?: boolean;
};

export const medalsData1: MedalsItem[] = [
  {
    title: "Medals_1",
    image: "/images/about/medal-1.png",
  },
  {
    title: "Medals_2",
    image: "/images/about/medal-2.png",
  },
  {
    title: "Medals_3",
    image: "/images/about/medal-3.png",
  },
];

export const medalsData2: MedalsItem[] = [
  {
    title: "Medals_4",
    image: "/images/about/medal-4.png",
  },
  {
    title: "Medals_5",
    image: "/images/about/medal-5.png",
    isBig: true,
  },
  {
    title: "Medals_6",
    image: "/images/about/medal-6.png",
  },
];
