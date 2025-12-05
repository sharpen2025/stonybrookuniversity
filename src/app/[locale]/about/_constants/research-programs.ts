import { Messages } from "next-intl";

export type ResearchProgramsItem = {
  title: keyof Messages["AboutPage"];
  children?: (keyof Messages["AboutPage"])[];
};

export const researchProgramsData1: ResearchProgramsItem[] = [
  {
    title: "Research_Programs_Left_2",
  },
  {
    title: "Research_Programs_Left_3",
    children: ["Research_Programs_Left_4", "Research_Programs_Left_5"],
  },
  {
    title: "Research_Programs_Left_6",
  },
  {
    title: "Research_Programs_Left_7",
  },
  {
    title: "Research_Programs_Left_8",
  },
  {
    title: "Research_Programs_Left_9",
  },
];

export const researchProgramsData2: ResearchProgramsItem[] = [
  {
    title: "Research_Programs_Right_2",
  },
  {
    title: "Research_Programs_Right_3",
  },
  {
    title: "Research_Programs_Right_4",
  },
  {
    title: "Research_Programs_Right_5",
  },
  {
    title: "Research_Programs_Right_6",
  },
  {
    title: "Research_Programs_Right_7",
  },
  {
    title: "Research_Programs_Right_8",
  },
];
