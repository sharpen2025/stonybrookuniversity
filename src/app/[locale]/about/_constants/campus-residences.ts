import { Messages } from "next-intl";

export type CampusResidencesItem = {
  num: string;
  text1: keyof Messages["AboutPage"];
  text2?: keyof Messages["AboutPage"];
};

export const campusResidencesData: CampusResidencesItem[] = [
  {
    num: "33",
    text1: "Campus_Residences_2",
  },
  {
    num: "27",
    text1: "Campus_Residences_3",
  },
  {
    num: "10,514",
    text1: "Campus_Residences_4",
    text2: "Campus_Residences_5",
  },
  {
    num: "78%",
    text1: "Campus_Residences_6",
  },
];
