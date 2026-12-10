"use client";
import Image from "next/image";
import { Project } from "../../../Model/@Types";
import { IconUrl, ProjectSec } from "@/Constants";
import Link from "next/link";
import { IoLogoGithub } from "react-icons/io5";
import { GrShare } from "react-icons/gr";
export function Box({ Project, ID }: { Project: Project; ID: number }) {
  
  const {PhotoUrl,Button} = ProjectSec
  return (
    <div className="lg:w-115 lg:h-130 sm:w-155 sm:h-170 w-135 h-150 perspective-midrange">
      <div className="shadow-lg shadow-primary group-hover/animate:shadow-2xl h-full w-full rounded-3xl overflow-hidden">
        <div className={"w-full h-15/20"}>
          <Image
            height={500}
            width={500}
            className="w-full lg:h-9/10 h-full "
            src={`${PhotoUrl}${Project.Cover}`}
            alt="Photo"
          />
        </div>
        <div className="absolute bottom-0 h-60 bg-primary flex justify-center items-center w-full rounded-b-3xl">
          <div className=" relative w-full transition-all ease-in h-full z-0 px-6 flex flex-col justify-around items-center">
            <h1 className="flex justify-center items-center font-semibold text-text-secondary lg:text-lg text-xl  z-10">
              {Project.Name.Tittle}
            </h1>
            <p className="flex justify-center items-center md:font-light font-semibold sm:font-normal text-text-secondary lg:text-[100%] text-lg z-10">
              {Project.Describe.Smart}
            </p>
            <div className="flex flex-row w-full gap-x-3 justify-center">
              {Project.Technology.map(({ Name, Icon }, index) => {
                if (index <= 2)
                  return (
                    <div
                      key={index}
                      className=" flex flex-row justify-start items-center gap-x-2 py-2 px-3 bg-bg-technology-emphasis rounded-2xl"
                    >
                      <Image
                        height={50}
                        width={50}
                        className="lg:w-8 lg:h-8 w-10 h-10"
                        src={`${IconUrl}${Icon}`}
                        alt="Icon"
                      />
                      <p className="lg:text-[75%] md:text-[90%] text-[100%] font-semibold">
                        {Name}
                      </p>
                    </div>
                  );
              })}
            </div>
            <div className="flex flex-row justify-center items-center gap-x-5">
              <Link
                className="flex flex-row justify-center items-center transition-colors ease-in border-2 cursor-pointer px-5 rounded-xl lg:text-lg text-xl font-bold text-nowrap text-text-secondary border-text-secondary bg-transparent hover:bg-text-secondary hover:text-primary lg:h-12 h-15 gap-x-2"
                href={`/Project/${ID}`}
              >
                {Button}
                <GrShare />
              </Link>
              {Project.Repository && (
                <Link
                  className="flex justify-center items-center transition-colors ease-in border-2 cursor-pointer lg:w-12 w-15 lg:h-12 h-15 rounded-xl lg:text-3xl text-4xl font-bold text-nowrap text-text-secondary border-text-secondary bg-transparent hover:bg-text-secondary hover:text-primary"
                  href={Project.Repository}
                >
                  <IoLogoGithub />
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
