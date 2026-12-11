"use client";
import { Projects } from "@/Constants";
import { Mobile, Web } from "@/Model/@Types";
import { Main } from "../Pieces/Project/Main";
import { Infs } from "../Pieces/Project/Infs";
import { Header } from "../Pieces";
export function ProjectView({ ID }: { ID: number }) {
  const Project = Projects[ID];
  const {
    Name,
    Describe,
    Repository,
    Photo,
    Features,
    Flags,
    Technology,
    Team,
  } = Project;
  const URL = (Project as Web).URL;
  const Download = (Project as Mobile).Download;
  return (
    <>
      <Header Animate={false} />
      <div className="relative flex xl:flex-row flex-col w-full h-full md:px-20 sm:px-10 px-2 md:pt-20 pt-25 gap-x-15">
        <Main
          Photo={Photo}
          Mob={Flags.some((plat) => plat.Name == "App") ? true : false}
          Technology={Technology}
        />
        <Infs
          Repository={Repository}
          URL={URL}
          Technology={Technology}
          Features={Features}
          Download={Download}
          Describe={Describe}
          Flags={Flags}
          Name={Name}
          Team={Team}
        />
      </div>
    </>
  );
}
