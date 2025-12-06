import { Messages } from "next-intl";

type FlyChinaPageMessages = keyof Messages["FlyChinaPage"];

export type ProgramOverviewItem = {
  title: FlyChinaPageMessages;
  children: FlyChinaPageMessages[] | FlyChinaPageMessages;
};

export const programOverviewData: ProgramOverviewItem[] = [
  {
    title: "Eligibility",
    children: ["Eligibility_1", "Eligibility_2", "Eligibility_3"],
  },
  {
    title: "Program_Location",
    children: "Program_Location_1",
  },
  {
    title: "Program_Duration",
    children: "Program_Duration_1",
  },
  {
    title: "Program_Instruction_Language",
    children: "Program_Instruction_Language_1",
  },
  {
    title: "Living_Arrangements",
    children: "Living_Arrangements_1",
  },
  {
    title: "Program_Dates",
    children: "Program_Dates_1",
  },
  {
    title: "Program_Course_Load",
    children: "Program_Course_Load_1",
  },
];

type ApplicationRequirementsRowItem = {
  title: FlyChinaPageMessages;
  value: FlyChinaPageMessages[];
};

type ApplicationRequirementsBodyItem = {
  title: FlyChinaPageMessages;
  sup?: number;
  rows: FlyChinaPageMessages | ApplicationRequirementsRowItem[];
};

export type ApplicationRequirementsData = {
  header: FlyChinaPageMessages[];
  body: ApplicationRequirementsBodyItem[];
};

export const applicationRequirementsData: ApplicationRequirementsData = {
  header: ["Performance_Requirements", "FLY@Tongji"],
  body: [
    {
      title: "Academic_Background",
      sup: 1,
      rows: "High_school_GPA_85+/100",
    },
    {
      title: "English_Proficiency",
      rows: [
        {
          title: "English_Proficiency_1_Title",
          value: [
            "English_Proficiency_1_1",
            "English_Proficiency_1_2",
            "English_Proficiency_1_3",
            "English_Proficiency_1_4",
          ],
        },
        {
          title: "English_Proficiency_2_Title",
          value: [
            "English_Proficiency_2_1",
            "English_Proficiency_2_2",
            "English_Proficiency_2_3",
            "English_Proficiency_2_4",
          ],
        },
      ],
    },
  ],
};

export type ProgramCostBodyItem = {
  title: FlyChinaPageMessages;
  rows: string[];
};

export type ProgramCostData = {
  header: FlyChinaPageMessages[];
  body: ProgramCostBodyItem[];
};

export const programCostData: ProgramCostData = {
  header: ["Program_Cost_Header_1", "Program_Cost_Header_2"],
  body: [
    {
      title: "Tuition",
      rows: ["$ 14,440.00", "$ 14,440.00"],
    },
    {
      title: "Program_Fee_Including_Housing",
      rows: ["$ 8,000.00", "$ 6,100.00"],
    },
    {
      title: "Estimated_Total",
      rows: ["$ 22,440.00", "$ 20,540.00"],
    },
  ],
};
