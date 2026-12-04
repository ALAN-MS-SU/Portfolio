import { IconType } from "react-icons";

export type StackSec = {
  Tittle: string;
  HeadLine: string;
  Describe: string;
  Emphasis: {
    Icon: {
      First: IconType,
      Last: IconType
    };
    Tittle: string;
    Describe: string;
  };
  Boxes: {
    Name: string;
    Describe: string;
    Icon: IconType;
    Color: "primary" | "secondary" | "third";
    Stack: {
      Name: string;
      Icon: string;
    }[];
  }[];
};
