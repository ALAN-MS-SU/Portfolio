import { Project } from "@/Model/@Types";
import Image from "next/image";
import { StackDiv } from "./StackDiv";
import { ProjectPage } from "@/Constants/ProjectPage";
import { FaLayerGroup } from "react-icons/fa";
export function Main({
  Photo,
  Mob,
  Technology,
}: Pick<Project, "Photo" | "Technology"> & { Mob?: boolean }) {
  const { Stack } = ProjectPage;
  return (
    <div className="@container w-1/2 flex flex-col gap-y-5">
      <div className={`w-full flex justify-center`}>
        <div
          className={`${Mob ? "@xl:w-2/6 @lg:w-3/8 @md:w-4/10 @sm:w-1/2 w-7/10" : "w-full"} h-100 relative`}
        >
          <div className="absolute w-101/100 h-102/100 rounded-3xl top-0 bg-gradient-to-br from-primary to-secondary shadow-lg shadow-primary" />
          <div
            className={`absolute ${Mob ? "left-0.5 top-1" : "left-1 top-1"} w-full h-full`}
          >
            <Image
              className={"rounded-3xl"}
              src={`/View/${Photo}`}
              alt={"Photo"}
              fill
            />
          </div>
        </div>
      </div>
      <div className="w-full bg-transparent @container">
        <div className="flex flex-row justify-center items-center gap-x-5">
          <FaLayerGroup className="w-20 h-20 text-primary" />
          <h1 className="text-3xl font-bold text-text-primary ">{Stack}</h1>
          <div className="bg-border-light h-[2px] w-full" />
        </div>

        <div className={"w-full flex flex-col h-full"}>
          <StackDiv Technologies={Technology} />
        </div>
      </div>
    </div>
  );
}
