"use client";
import { Projects, LengthDiv, FilterItems, ProjectSec } from "@/Constants";
import { Box, PagButtons } from "@/Components/Pieces";
import { RefObject, useRef, useState } from "react";
import { Mobile, Web } from "@/Model/@Types";
import { PoPapFilter } from "./Filter";
import { IoIosArrowDown } from "react-icons/io";
import { IoFunnelOutline } from "react-icons/io5";
import { Reveal } from "../Animate/Reveal";
export function ViewProjects({ Query }: { Query: string[] }) {
  const FilterDiv = useRef(null);
  const { NotFound, Tittle, HeadLine, Describe, FilterText } = ProjectSec;
  const [Filter, SetFilter] = useState<string[]>(Query);
  const [Pop, OpenPop] = useState(false);
  const [Pagination, SetPagination] = useState<number>(0);
  const Filtered: (Mobile | Web)[] =
    Filter.length > 0
      ? Projects.filter((Project) => {
          if (
            Filter.some((filter) => {
              return Project.Technology.some(({ Name }) => {
                return Name === filter;
              });
            })
          )
            return Project;
          if (
            Filter.some((filter) => {
              return Project.Flags.some((Flags) => {
                return Flags.Name === filter;
              });
            })
          )
            return Project;
        })
      : Projects;
  const Bg = useRef<HTMLDivElement>(null);
  const FilterOptions = useRef<HTMLDivElement>(null);
  const LengthButtons: number = Math.ceil(Filtered.length / LengthDiv);
  function DivBoxes(i: number) {
    const Items: (Web | Mobile)[] = [];
    for (let j = 1; j <= LengthDiv; j++) {
      if (i == 0) {
        Items.push(Filtered[j - 1]);
      } else {
        if (Filtered.length >= LengthDiv * i + j) {
          Items.push(Filtered[LengthDiv * i + j - 1]);
        }
      }
    }
    return Items;
  }
  const Boxes: (Web | Mobile)[][] = [];
  for (let i = 0; i <= LengthButtons - 1; i++) {
    Boxes.push(DivBoxes(i));
  }

  const Filters: RefObject<string[]> = useRef(Query);
  return (
    <section className="flex flex-col items-center w-full min-h-screen" id="Projects">
      <Reveal>
        <div className="flex flex-row justify-start items-center gap-x-5 mb-3">
          <h1 className="md:text-lg text-xl font-bold text-primary ">
            {Tittle}
          </h1>
          <div className="bg-primary h-0.5 w-23" />
        </div>
      </Reveal>
      <Reveal>
        <h2 className="md:text-6xl text-7xl text-center mb-5 font-bold">
          {HeadLine}
        </h2>
        <p className="md:text-lg text-xl text-justify text-text-primary-light">
          {Describe}
        </p>
      </Reveal>

      <div
        ref={FilterDiv}
        className="flex flex-row justify-center items-center md:gap-x-18.5 sm:gap-x-12.5 gap-x-2.5 transition-all ease-in z-20 relative"
      >
        <Reveal>
          <button
            className="flex flex-row justify-between items-center bg-transparent text-primary font-semibold border-2 border-primary py-3 lg:text-xl text-2xl rounded-2xl px-3 gap-x-10 z-0 transition-all ease-in hover:bg-primary hover:text-text-secondary mt-5 cursor-pointer"
            onClick={() => {
              document.body.classList.toggle("overflow-y-hidden");
              OpenPop(true);
            }}
          >
            <IoFunnelOutline className="lg:text-2xl text-3xl" />
            {FilterText}
            <IoIosArrowDown className="lg:text-2xl text-3xl" />
          </button>
        </Reveal>
        {Pop && (
          <PoPapFilter
            Bg={Bg}
            FilterItems={FilterItems}
            OpenFilter={() => {
              document.body.classList.toggle("overflow-y-hidden");
              OpenPop(false);
            }}
            Filters={Filters}
            SetFilter={SetFilter}
            SetPagination={SetPagination}
            FilterOptions={FilterOptions}
          />
        )}
      </div>

      <Reveal className="w-full">
        <div className="w-full p-10">
          {Boxes.length < 1 ? (
            <h2 className="min-h-[470px] flex justify-center items-center text-5xl font-bold text-text-primary">
              {NotFound}
            </h2>
          ) : (
            <div className="w-full gap-y-[30px] lg:px-4 px-2 xl:grid-cols-3 lg:grid-cols-2 grid-cols-1 row-auto grid justify-items-center">
              {Boxes[Pagination].map((Project, index) => {
                if (Project)
                  return (
                    <div
                      key={index}
                      className={`box animate-box-in ${
                        (index + 1) % 3 === 0
                          ? "xl:col-span-1 lg:col-span-2 col-span-1"
                          : ""
                      }`}
                    >
                      <Box Project={Project} ID={Projects.indexOf(Project)} />
                    </div>
                  );
              })}
            </div>
          )}
        </div>
        <PagButtons
          Pagination={Pagination}
          Items={Boxes}
          SetPagination={SetPagination}
        />
      </Reveal>
    </section>
  );
}
