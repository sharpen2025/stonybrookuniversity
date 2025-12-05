import { Messages } from "next-intl";

export type CampusLocationNumItem = {
  num: number;
  text: keyof Messages["AboutPage"];
};

export const campusLodationData: (keyof Messages["AboutPage"])[] = [
  "Campus_Location_Location_1",
  "Campus_Location_Location_2",
  "Campus_Location_Location_3",
  "Campus_Location_Location_4",
  "Campus_Location_Location_5",
];

export const campusLocationNumData: CampusLocationNumItem[] = [
  {
    num: 5.88,
    text: "Campus_Location_1",
  },
  {
    num: 213,
    text: "Campus_Location_2",
  },
];
