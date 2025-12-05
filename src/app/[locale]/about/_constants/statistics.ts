import { Messages } from "next-intl";

export type StatisticsItem = {
  number: string;
  description: keyof Messages["AboutPage"];
};

export const statisticsData: StatisticsItem[] = [
  {
    number: "98%",
    description: "Statistics_1",
  },
  {
    number: "2700+",
    description: "Statistics_2",
  },
  {
    number: "850+",
    description: "Statistics_3",
  },
  {
    number: "10 of 300",
    description: "Statistics_4",
  },
];
