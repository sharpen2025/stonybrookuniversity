import { Messages } from "next-intl";

export type RankedProgramsProgramItem = {
  number: string;
  name: keyof Messages["AboutPage"];
  source: keyof Messages["AboutPage"];
};

export const rankedProgramsProgramsData: RankedProgramsProgramItem[] = [
  {
    number: "#3",
    name: "RankedPrograms_Program1_Name",
    source: "RankedPrograms_Program1_Source",
  },
  {
    number: "#3",
    name: "RankedPrograms_Program2_Name",
    source: "RankedPrograms_Program2_Source",
  },
  {
    number: "#9",
    name: "RankedPrograms_Program3_Name",
    source: "RankedPrograms_Program3_Source",
  },
  {
    number: "#28",
    name: "RankedPrograms_Program4_Name",
    source: "RankedPrograms_Program4_Source",
  },
  {
    number: "#24",
    name: "RankedPrograms_Program5_Name",
    source: "RankedPrograms_Program5_Source",
  },
];
