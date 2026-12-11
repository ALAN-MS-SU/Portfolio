"use client";
import { IconUrl } from "@/Constants";
import { StackSection } from "@/Constants/Stack";
import { MapEmphasis } from "@/Functions/Text/Text";
import { BgColors, BorderColors, Colors } from "@/Model/@Types";
import Image from "next/image";
import { Reveal } from "../Animate/Reveal";

export function Stack() {
  const { Tittle, HeadLine, Describe, Boxes, Emphasis } = StackSection;
  const Head = MapEmphasis({
    Text: HeadLine,
    className:
      "bg-clip-text text-transparent bg-gradient-to-br from-third to-secondary",
  });
  return (
    <section id="Stack" className={"min-h-screen lg:px-20 md:px-10 sm:px-5 px-3"}>
      <div className="flex flex-col w-full">
        <div className="md:w-200 w-full">
          <Reveal>
            <div className="flex flex-row justify-start items-center gap-x-5 mb-5">
              <h1 className="text-lg font-bold text-primary ">{Tittle}</h1>
              <div className="bg-primary h-[2px] w-50" />
            </div>

            <h2 className="sm:text-[300%] text-4xl font-bold w-full leading-none mb-5">
              {Head.map(({ Item }) => {
                return Item;
              })}
            </h2>
          </Reveal>
          <Reveal>
            <p className="text-lg text-justify text-text-primary-light">
              {Describe}
            </p>
          </Reveal>
        </div>

        <Reveal>
          <div className="grid 2xl:grid-cols-2 grid-cols-1 mt-5 gap-5 w-full">
            {Boxes.map(({ Name, Describe, Stack, Icon, Color }, index) => {
              return (
                <div
                  key={index}
                  className={`flex flex-row border-2 ${BorderColors[Color]} p-5 rounded-4xl justify-start h-55 w-full`}
                >
                  <Icon
                    className={`${Colors[Color]} w-25 h-25 sm:block hidden`}
                  />
                  <div
                    className={`h-20 w-0.5 ${BgColors[Color]} mx-8 sm:block hidden`}
                  />
                  <div className="flex flex-col justify-between w-full">
                    <h3
                      className={`${Colors[Color]} font-bold sm:text-3xl text-2xl`}
                    >
                      {Name}
                    </h3>
                    <p className="sm:text-xl text-lg text-text-primary-light">
                      {Describe}
                    </p>
                    <div className="flex flex-row justify-around 2xl:w-8/10 lg:w-1/2 md:w-2/3 sm:w-3/4 w-full">
                      {Stack.map(({ Name, Icon }, index) => {
                        return (
                          <div
                            key={index}
                            className="flex flex-col justify-center items-center"
                          >
                            <Image
                              height={0}
                              width={0}
                              alt={Name}
                              className="w-15 h-15"
                              src={`${IconUrl}${Icon}`}
                            />
                            <h4>{Name}</h4>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>
        <Reveal>
          <div className="bg-bg-emphasis border-2 border-primary w-full h-30 rounded-4xl flex flex-row justify-start items-center md:pl-10 pl-5 mt-15 relative">
            <Emphasis.Icon.First className="w-15 h-15 text-primary sm:block hidden" />
            <div
              className={`h-20 w-0.5 bg-primary md:mx-8 mx-4 sm:block hidden`}
            />
            <div>
              <h3 className="font-bold sm:text-2xl text-xl">{Emphasis.Tittle}</h3>
              <p className="md:text-lg text-sm 2xl:w-19/20 sm:w-9/10 w-full">
                {Emphasis.Describe}
              </p>
            </div>
            <Emphasis.Icon.Last className="md:w-15 md:h-15 w-12 h-12 text-primary absolute right-5 md:top-[calc(50%-1.875rem)] top-[calc(50%-1.5rem)] sm:block hidden" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
