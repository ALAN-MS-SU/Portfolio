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
    <section id="Stack" className={"min-h-screen px-20"}>
      <div className="flex flex-col w-full">
        <div className="w-200">
          <Reveal>
            <div className="flex flex-row justify-start items-center gap-x-5 mb-5">
              <h1 className="text-lg font-bold text-primary ">{Tittle}</h1>
              <div className="bg-primary h-[2px] w-50" />
            </div>

            <h2 className="text-[300%] font-bold w-full leading-none mb-5">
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
          <div className="grid grid-cols-2 mt-5 gap-5 w-full">
            {Boxes.map(({ Name, Describe, Stack, Icon, Color }, index) => {
              return (
                <div
                  key={index}
                  className={`flex flex-row border-2 ${BorderColors[Color]} p-5 rounded-4xl justify-start h-50 w-full`}
                >
                  <Icon className={`${Colors[Color]} w-25 h-25`} />
                  <div className={`h-20 w-0.5 ${BgColors[Color]} mx-8`} />
                  <div className="flex flex-col justify-between w-full">
                    <h3 className={`${Colors[Color]} font-bold text-3xl`}>
                      {Name}
                    </h3>
                    <p className="text-xl text-text-primary-light">
                      {Describe}
                    </p>
                    <div className="flex flex-row justify-around w-8/10">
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
          <div className="bg-bg-emphasis border-2 border-primary w-full h-30 rounded-4xl flex flex-row justify-start items-center pl-10 mt-15 relative">
            <Emphasis.Icon.First className="w-15 h-15 text-primary" />
            <div className={`h-20 w-0.5 bg-primary mx-8`} />
            <div>
              <h3 className="font-bold text-2xl">{Emphasis.Tittle}</h3>
              <p className="text-lg">{Emphasis.Describe}</p>
            </div>
            <Emphasis.Icon.Last className="w-15 h-15 text-primary absolute right-5 top-[cacl(50%-30px)]" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
