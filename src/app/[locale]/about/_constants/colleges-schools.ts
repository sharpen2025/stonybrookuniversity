import { Messages } from "next-intl";

export type CollegesAndSchoolsItem = {
  title: keyof Messages["AboutPage"];
  image: string;
};

export const collegesAndSchoolsData: CollegesAndSchoolsItem[] = [
  {
    title: "Colleges_Schools_1",
    image: "/images/about/colleges-and-schools-1.jpg",
  },
  {
    title: "Colleges_Schools_2",
    image: "/images/about/colleges-and-schools-2.jpg",
  },
  {
    title: "Colleges_Schools_3",
    image: "/images/about/colleges-and-schools-3.png",
  },
  {
    title: "Colleges_Schools_4",
    image: "/images/about/colleges-and-schools-4.jpg",
  },
  {
    title: "Colleges_Schools_5",
    image: "/images/about/colleges-and-schools-5.jpg",
  },
  {
    title: "Colleges_Schools_6",
    image: "/images/about/colleges-and-schools-6.jpg",
  },
  {
    title: "Colleges_Schools_7",
    image: "/images/about/colleges-and-schools-7.jpg",
  },
  {
    title: "Colleges_Schools_8",
    image: "/images/about/colleges-and-schools-8.jpg",
  },
  {
    title: "Colleges_Schools_9",
    image: "/images/about/colleges-and-schools-9.jpg",
  },
  {
    title: "Colleges_Schools_10",
    image: "/images/about/colleges-and-schools-10.jpg",
  },
  {
    title: "Colleges_Schools_11",
    image: "/images/about/colleges-and-schools-11.jpg",
  },
  {
    title: "Colleges_Schools_12",
    image: "/images/about/colleges-and-schools-12.jpg",
  },
];
