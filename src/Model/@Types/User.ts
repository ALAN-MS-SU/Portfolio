import { IconType } from "react-icons";

export type User = {
  Name: string;
  PhotoUrl: string;
  Describe: string;
  Available: string;
  Acting: string;
  Buttons: {
    Projects: string;
    Contacts: string;
  };
  MainJobs: string[];
  Statistics: {
    Name: string;
    Statistic: number;
    Icon: IconType;
  }[];
};
export type About = {
  Tittle: string;
  HeadLine: string;
  ButtonEmphasis: string;
  About: string[];
  Emphasis: {
    Tittle: string;
    Describe: string;
  };
  Cards: {
    Name: string;
    Statistic: string;
    Icon: IconType;
    Color: "primary" | "secondary" | "third";
  }[];
};
export type Stack = {
  Name: string;
  Icon: string;
};
