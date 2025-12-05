import { Messages } from "next-intl";

export type NobelPrizeWinnerItem = {
  image: string;
  name: keyof Messages["AboutPage"];
  description: keyof Messages["AboutPage"];
};

export const nobelPrizeWinnersData: NobelPrizeWinnerItem[] = [
  {
    image: "/images/about/3.png",
    name: "Nobel_Prize_Winners_1",
    description: "Nobel_Prize_Winners_1_Description",
  },
  {
    image: "/images/about/4.png",
    name: "Nobel_Prize_Winners_2",
    description: "Nobel_Prize_Winners_2_Description",
  },
  {
    image: "/images/about/6.png",
    name: "Nobel_Prize_Winners_3",
    description: "Nobel_Prize_Winners_3_Description",
  },
  {
    image: "/images/about/5.png",
    name: "Nobel_Prize_Winners_4",
    description: "Nobel_Prize_Winners_4_Description",
  },
];
