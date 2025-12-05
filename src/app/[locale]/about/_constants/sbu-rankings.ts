import { Messages } from "next-intl";

export type SbuRankingItem = {
  number: string;
  description: keyof Messages["AboutPage"];
  source: keyof Messages["AboutPage"];
  image: string;
};

export const sbuRankingsData: SbuRankingItem[] = [
  {
    number: "1%",
    description: "SBU_Rankings_Rank1_Description",
    source: "SBU_Rankings_Rank1_Source",
    image: "/images/home/trophy.png",
  },
  {
    number: "#1",
    description: "SBU_Rankings_Rank2_Description",
    source: "SBU_Rankings_Rank2_Source",
    image: "/images/home/award.png",
  },
  {
    number: "#26",
    description: "SBU_Rankings_Rank3_Description",
    source: "SBU_Rankings_Rank3_Source",
    image: "/images/home/trophy.png",
  },
  {
    number: "#58",
    description: "SBU_Rankings_Rank4_Description",
    source: "SBU_Rankings_Rank4_Source",
    image: "/images/home/award.png",
  },
];
