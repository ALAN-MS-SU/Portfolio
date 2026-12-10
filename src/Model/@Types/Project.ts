import { IconType } from "react-icons";

export class Project {
  Name: {
    Tittle: string;
    SubTittle: string;
  };
  Describe: {
    Smart: string;
    Full: string;
  };
  Cover: string;
  Repository?: string;
  Flags: { Name: string; Icon: IconType }[];
  Photo: string;
  Features: string[];
  Technology: { Name: string; Icon: string }[];
  Team: number | false;
  constructor(
    Name: {
      Tittle: string;
      SubTittle: string;
    },
    Describe: {
      Smart: string;
      Full: string;
    },
    Cover: string,
    Repository: string,
    Flags: { Name: string; Icon: IconType }[],
    Photo: string,
    Features: string[],

    Technology: { Name: string; Icon: string }[],
    Team: number | false,
  ) {
    this.Name = Name;
    this.Describe = Describe;
    this.Cover = Cover;
    this.Features = Features;
    this.Repository = Repository;
    this.Flags = Flags;
    this.Photo = Photo;
    this.Technology = Technology;
    this.Team = Team;
  }
}
export class Web extends Project {
  URL?: string;
  constructor(
    Name: {
      Tittle: string;
      SubTittle: string;
    },
    Describe: {
      Smart: string;
      Full: string;
    },
    Cover: string,
    Features: string[],
    Repository: string,
    Flags: { Name: string; Icon: IconType }[],
    Photo: string,

    Technology: { Name: string; Icon: string }[],
    Team: number | false,
    URL?: string,
  ) {
    super(
      Name,
      Describe,
      Cover,
      Repository,
      Flags,
      Photo,
      Features,
      Technology,
      Team,
    );
    this.URL = URL;
  }
}
export class Mobile extends Project {
  Download?: string;
  constructor(
    Name: {
      Tittle: string;
      SubTittle: string;
    },
    Describe: {
      Smart: string;
      Full: string;
    },
    Cover: string,
    Features: string[],
    Repository: string,
    Flags: { Name: string; Icon: IconType }[],
    Photo: string,

    Technology: { Name: string; Icon: string }[],
    Team: number | false,
    Download?: string,
  ) {
    super(
      Name,
      Describe,
      Cover,
      Repository,
      Flags,
      Photo,
      Features,
      Technology,
      Team,
    );
    this.Download = Download;
  }
}
export interface Items {
  Name: string;
  Icon: IconType;
  Items: { Name: string; Icon: string }[];
}
