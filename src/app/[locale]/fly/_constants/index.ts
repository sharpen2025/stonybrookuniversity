import { Messages } from "next-intl";

export const flyProgramIntroHighlightData: (keyof Messages["FlyPage"])[] = [
  "Fly_Program_Intro_Highlight_1",
  "Fly_Program_Intro_Highlight_2",
  "Fly_Program_Intro_Highlight_3",
  "Fly_Program_Intro_Highlight_4",
];

export type FlyProgramIntroLocationItem = {
  label: keyof Messages["FlyPage"];
  href: string;
};

export const flyProgramIntroLocationData: FlyProgramIntroLocationItem[] = [
  {
    label: "Fly_Program_Intro_Location_China",
    href: "/china",
  },
  {
    label: "Fly_Program_Intro_Location_Korea",
    href: "/korea",
  },
  {
    label: "Fly_Program_Intro_Location_Italy",
    href: "/italy",
  },
];

export const howToApplyApplyContentData: (keyof Messages["FlyPage"])[] = [
  "How_To_Apply_Apply_Content_3",
  "How_To_Apply_Apply_Content_4",
  "How_To_Apply_Apply_Content_5",
];

export const admittedStudentsInfoApplyContentData: (keyof Messages["FlyPage"])[] =
  [
    "Students_Admitted_To_Stony_Brook_Apply_Content_3",
    "Students_Admitted_To_Stony_Brook_Apply_Content_4",
    "Students_Admitted_To_Stony_Brook_Apply_Content_5",
  ];
