import { Messages } from "next-intl";

export type CampusAmenitiesItem = {
  image: string;
  title: keyof Messages["AboutPage"];
};

export const campusAmenitiesData: CampusAmenitiesItem[] = [
  {
    image: "/images/about/campus01.png",
    title: "Campus_Amenities_1",
  },
  {
    image: "/images/about/campus02.png",
    title: "Campus_Amenities_2",
  },
  {
    image: "/images/about/campus03.png",
    title: "Campus_Amenities_3",
  },
  {
    image: "/images/about/campus04.png",
    title: "Campus_Amenities_4",
  },
  {
    image: "/images/about/campus05.png",
    title: "Campus_Amenities_5",
  },
  {
    image: "/images/about/campus06.png",
    title: "Campus_Amenities_6",
  },
];
