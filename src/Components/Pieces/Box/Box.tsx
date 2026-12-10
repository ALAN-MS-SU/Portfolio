"use client";
import Image from "next/image";
import { Project } from "../../../Model/@Types";
import { IconUrl } from "@/Constants";
import Link from "next/link";
import { IoLogoGithub } from "react-icons/io5";
import { GrShare } from "react-icons/gr";
export function Box({ Project, ID }: { Project: Project; ID: number }) {
  const URL = "/Cover/";
  return (
    <div className="xl:w-[460px] xl:h-[540px] md:w-[520px] md:h-[550px] w-[360px] h-[440px] perspective-midrange">
      <div className="shadow-lg shadow-primary group-hover/animate:shadow-2xl h-full w-full rounded-3xl overflow-hidden">
        <div
          className={
            "xl:w-full xl:h-[390px] md:w-[400px] md:h-[400px] w-[290px] h-[290px]"
          }
        >
          <Image
            height={500}
            width={500}
            className="w-full h-full "
            src={`${URL}${Project.Cover}`}
            alt="Photo"
          />
        </div>
        <div className="absolute bottom-0 h-60 bg-primary flex justify-center items-center w-full rounded-b-3xl">
          <div className=" relative w-full transition-all ease-in h-full z-0 px-6 flex flex-col justify-around items-center">
            <h1 className="flex justify-center items-center font-semibold text-text-secondary lg:text-lg text-sm z-10">
              {Project.Name.Tittle}
            </h1>
            <p className="flex justify-center items-center font-light text-text-secondary text-[100%] z-10">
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
                        className="w-8 h-8"
                        src={`${IconUrl}${Icon}`}
                        alt="Icon"
                      />
                      <p className="text-[75%] font-semibold">{Name}</p>
                    </div>
                  );
              })}
            </div>
            <div className="flex flex-row justify-center items-center gap-x-5">
              <Link
                className="flex flex-row justify-center items-center transition-colors ease-in border-2 cursor-pointer px-5 rounded-xl lg:text-lg text-md font-bold text-nowrap text-text-secondary border-text-secondary bg-transparent hover:bg-text-secondary hover:text-primary h-12 gap-x-2"
                href={`/Project/${ID}`}
              >
                Ver projeto
                <GrShare />
              </Link>
              {Project.Repository && (
                <Link
                  className="flex justify-center items-center transition-colors ease-in border-2 cursor-pointer w-12 h-12 rounded-xl text-3xl font-bold text-nowrap text-text-secondary border-text-secondary bg-transparent hover:bg-text-secondary hover:text-primary"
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
