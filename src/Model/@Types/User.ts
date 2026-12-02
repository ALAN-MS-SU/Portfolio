import React from "react";
import { IconType } from "react-icons";

export type User = {
  Name: string;
  PhotoUrl: string;
  Describe: string;
  Available: string;
  Acting: string;
  MainJobs: string[];
  Statistics: {
    Name: string;
    Statistic: number;
    Icon: IconType;
  }[];
};
