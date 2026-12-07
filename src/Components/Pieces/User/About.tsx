import { AboutUser } from "@/Constants";
import { GrTrophy } from "react-icons/gr";
import Link from "next/link";
import { MapEmphasis } from "@/Functions/Text/Text";
import { FaArrowRightLong } from "react-icons/fa6";
import { Reveal } from "../Animate/Reveal";
import { Colors } from "@/Model/@Types";
export function About() {
  const { Tittle, HeadLine, About, Emphasis, Cards } = AboutUser;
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
        className="flex flex-row justify-between items-center gap-x-0 w-full min-h-screen px-20 h-full"
      >
        <div className="w-11/20 min-h-screen flex flex-col justify-center ">
          <Reveal>
            <div className="flex flex-row justify-start items-center gap-x-5 mb-5">
              <h1 className="text-lg font-bold text-primary ">{Tittle}</h1>
              <div className="bg-primary h-[2px] w-50" />
            </div>
            <h2 className="text-[275%] font-bold w-full mb-7">
              {Head.map(({ Item }) => {
                return Item;
              })}
            </h2>
          </Reveal>
          <Reveal>
            <div className="flex flex-col gap-y-10">
              <p className="text-lg text-text-primary-light text-justify">
                {P1.map(({ Item }) => {
                  return Item;
                })}
              </p>
              <p className="text-lg text-text-primary-light text-justify">
                {P2.map(({ Item }) => {
                  return Item;
                })}
              </p>
            </div>
          </Reveal>
          <Reveal>
            <div className="flex flex-row bg-bg-emphasis px-5 pl-10 h-45 w-[105%] justify-start items-center gap-x-8 rounded-4xl border-2 border-border-light mt-10 relative overflow-hidden">
              <div className="absolute left-0 bg-primary h-full w-2" />
              <GrTrophy className=" text-primary w-20 h-20" />
              <div className="w-8/10 flex flex-col gap-y-3 justify-start">
                <h3 className="font-bold text-2xl">{Emphasis.Tittle}</h3>
                <p className="text-justify">{Emphasis.Describe}</p>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="w-9/20 min-h-screen flex flex-col items-center">
          <div className="relative top-30 left-15">
            <Reveal>
              <div className="grid grid-cols-2 gap-5 w-auto">
                {Cards.map(({ Name, Statistic, Icon, Color }, index) => {
                  return (
                    <div
                      key={index}
                      className="border-border-light border-2 w-80 h-60 rounded-4xl px-8 flex flex-col justify-center hover:border-primary transition-all ease-in"
                    >
                      <Icon className={`text-7xl ${Colors[Color]}`} />
                      <h3 className="font-bold text-3xl w-full">{Name}</h3>
                      <p className="w-full text-lg text-text-primary-light">
                        {Statistic}
                      </p>
                    </div>
                  );
                })}
              </div>
            </Reveal>
            <Reveal>
              <div className="h-45 flex justify-center items-center">
                <Link
                  href={"/#Projects"}
                  className="bg-primary font-bold text-lg text-text-secondary py-5 px-15 rounded-full flex flex-row justify-center items-center gap-x-10 shadow-2xl shadow-transparent hover:shadow-primary transition-all ease-in hover:scale-105"
                >
                  Ver meus projetos
                  <FaArrowRightLong className="text-2xl transition-all ease-in" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
