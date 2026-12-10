"use client";
import { Projects } from "@/Constants";
import { Mobile, Web } from "@/Model/@Types";
import { FaArrowLeftLong } from "react-icons/fa6";
import { Button } from "../Pieces/Shared/Button";
import { useRouter } from "next/navigation";
import { Main } from "../Pieces/Project/Main";
import { Infs } from "../Pieces/Project/Infs";
import { ProjectPage } from "@/Constants/ProjectPage";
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
      <Header />
      <div className="relative flex flex-row w-full h-full px-10 pt-20 gap-x-15">
        {/* <Button
        onClick={Router.back}
        className="absolute md:w-auto w-full flex flex-row justify-center gap-x-3 outline-none items-center transition-colors ease-in border-2 cursor-pointer lg:p-3 p-2 md:rounded-xl md:border-x-2 border-x-0 md:border-t-2 border-t-0 lg:text-xl text-md font-bold text-nowrap ButtonOff left-15 top-5"
      >
        <FaArrowLeftLong className="w-full" />
        <p className=" text-lg font-semibold">{Exit}</p>
      </Button> */}
        <Main
          Photo={Photo}
          Mob={Flags.some((plat) => plat.Name == "App") ? true : false}
          Technology={Technology}
        />
        <Infs
          Repository={Repository}
          URL={URL}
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
