import { AboutUser } from "@/Constants/About";
import { GrTrophy } from "react-icons/gr";
import Link from "next/link";
import { MapEmphasis } from "@/Functions/Text/Text";
import { FaArrowRightLong } from "react-icons/fa6";
import { Reveal } from "../Animate/Reveal";
import { Colors } from "@/Model/@Types";
export function About() {
  const { Tittle, HeadLine, About, Emphasis, Cards, ButtonEmphasis } =
    AboutUser;
  const Head = MapEmphasis({
    Text: HeadLine,
    className:
      "bg-clip-text text-transparent bg-gradient-to-br from-third to-secondary",
  });
  const P1 = MapEmphasis({ Text: About[0], className: "font-bold" });
  const P2 = MapEmphasis({ Text: About[1], className: "font-bold" });
  return (
    <>
      <section
        id="About"
        className="flex xl:flex-row flex-col justify-between items-center gap-x-0 w-full min-h-screen md:px-20 sm:px-10 px-4 h-full pb-20"
      >
        <div className="xl:w-11/20 w-full h-full flex flex-col justify-center sm:px-0 px-1 ">
          <Reveal>
            <div className="flex flex-row justify-start items-center gap-x-5 mb-5">
              <h1 className="text-lg font-bold text-primary ">{Tittle}</h1>
              <div className="bg-primary h-[2px] w-50" />
            </div>
            <h2 className="2xl:text-[275%] xl:text-[250%] md:text-[275%] sm:text-4xl text-2xl font-bold w-full mb-7">
              {Head.map(({ Item }) => {
                return Item;
              })}
            </h2>
          </Reveal>
          <Reveal>
            <div className="flex flex-col gap-y-10">
              <p className="2xl:text-lg xl:text-[100%] text-lg text-text-primary-light text-justify">
                {P1.map(({ Item }) => {
                  return Item;
                })}
              </p>
              <p className="2xl:text-lg xl:text-[100%] text-lg text-text-primary-light text-justify">
                {P2.map(({ Item }) => {
                  return Item;
                })}
              </p>
            </div>
          </Reveal>
          <Reveal className="xl:block hidden">
            <div className="flex flex-row bg-bg-emphasis px-5 pl-10 h-45 w-[105%] justify-start items-center gap-x-8 rounded-4xl border-2 border-border-light mt-10 relative overflow-hidden">
              <div className="absolute left-0 bg-primary h-full w-2" />
              <GrTrophy className=" text-primary 2xl:w-20 2xl:h-20 h-15 w-15" />
              <div className="md:w-8/10 w-full flex flex-col gap-y-3 justify-start">
                <h3 className="font-bold 2xl:text-2xl xl:text-xl text-2xl">
                  {Emphasis.Tittle}
                </h3>
                <p className="2xl:text-[100%] xl:text-sm text-[100%] text-justify">
                  {Emphasis.Describe}
                </p>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="xl:w-9/20 w-full 2xl:h-screen h-200 flex flex-col items-center">
          <div className="relative 2xl:top-30 xl:top-35 top-0 xl:mt-0 mt-5 xl:left-15">
            <Reveal>
              <div className="flex justify-center items-center">
                <div className="flex flex-wrap md:w-175 w-full justify-center items-center md:gap-5 gap-3 ">
                  {Cards.map(({ Name, Statistic, Icon, Color }, index) => {
                    return (
                      <div
                        key={index}
                        className="border-border-light border-2 2xl:w-80 2xl:h-60 xl:h-50 xl:w-70 md:w-80 md:h-60 sm:w-70 sm:h-50 w-65 h-45 rounded-4xl px-8 flex flex-col justify-center hover:border-primary transition-all ease-in"
                      >
                        <Icon
                          className={`md:text-7xl text-6xl ${Colors[Color]}`}
                        />
                        <h3 className="font-bold 2xl:text-3xl xl:text-2xl md:text-3xl text-2xl w-full">
                          {Name}
                        </h3>
                        <p className="w-full 2xl:text-lg xl:text-sm md:text-lg text-[100%] text-text-primary-light">
                          {Statistic}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </Reveal>
            <Reveal>
              <div className="h-45 flex justify-center items-center">
                <Link
                  href={"/#Projects"}
                  className="bg-primary font-bold text-lg text-text-secondary py-5 px-15 rounded-full flex flex-row justify-center items-center gap-x-10 shadow-2xl shadow-transparent hover:shadow-primary transition-all ease-in hover:scale-105"
                >
                  {ButtonEmphasis}
                  <FaArrowRightLong className="text-2xl transition-all ease-in" />
                </Link>
              </div>
            </Reveal>
            <Reveal className="xl:hidden block">
              <div className="flex flex-row bg-bg-emphasis px-5 md:pl-10 pl-5 md:min-h-35 min-h-40 h-auto w-full justify-start items-center md:gap-x-8 gap-x-5 rounded-4xl border-2 border-border-light mt-0 relative overflow-hidden">
                <div className="absolute left-0 bg-primary h-full w-2" />
                <GrTrophy className="shrink-0 text-primary 2xl:w-20 2xl:h-20 xl:h-15 xl:w-15 md:w-20 md:h-20 w-12 h-12" />
                <div className="md:w-8/10 w-full flex flex-col gap-y-3 justify-start">
                  <h3 className="font-bold 2xl:text-2xl xl:text-xl md:text-2xl text-lg">
                    {Emphasis.Tittle}
                  </h3>
                  <p className="2xl:text-[100%] xl:text-sm md:text-[100%] text-sm text-justify">
                    {Emphasis.Describe}
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
