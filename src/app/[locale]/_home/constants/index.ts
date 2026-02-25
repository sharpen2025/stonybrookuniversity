import { Messages } from "next-intl";

export type RankingsItem = {
  title: keyof Messages["HomePage"];
  description: keyof Messages["HomePage"];
  number: string;
  isTop: boolean;
};

export const rankingsData: RankingsItem[] = [
  {
    title: "Rankings_Rank1_Title",
    description: "Rankings_Description",
    number: "1",
    isTop: false,
  },
  {
    title: "Rankings_Rank2_Title",
    description: "Rankings_Description",
    number: "26",
    isTop: false,
  },
  {
    title: "Rankings_Rank3_Title",
    description: "Rankings_Description",
    number: "13",
    isTop: false,
  },
  {
    title: "Rankings_Rank4_Title",
    description: "Rankings_Description",
    number: "59",
    isTop: true,
  },
];
