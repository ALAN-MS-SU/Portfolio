"use client";
import { ContactSec } from "@/Constants/Contacts";
import { MapEmphasis } from "@/Functions/Text/Text";
import Link from "next/link";
import { FaArrowRightLong } from "react-icons/fa6";
import { Reveal } from "../Animate/Reveal";
export function Contact() {
  const { Tittle, HeadLine, Phase, Contacts, Status } = ContactSec;
  const HeadTittle = MapEmphasis({
    Text: HeadLine.Tittle,
    className: "text-primary",
  });
  const PhaseTittle = MapEmphasis({
    Text: Phase.Tittle,
    className:
      "text-transparent bg-clip-text bg-gradient-to-br from-third to-secondary",
  });
  return (
    <section id="Contact" className="flex flex-col min-h-screen px-20">
      <Reveal>
        <div className="flex flex-row justify-center items-center gap-x-5 mb-5">
          <div className="bg-primary h-[2px] w-50" />
          <h1 className="text-xl font-bold border-2 rounded-full border-primary px-6 py-3 text-primary leading-5 tracking-widest">
            {Tittle.toLocaleUpperCase()}
          </h1>
          <div className="bg-primary h-[2px] w-50" />
        </div>
      </Reveal>
      <Reveal>
        <h2 className="text-6xl text-center mb-5 font-bold">
          {HeadTittle.map(({ Item }) => {
            return Item;
          })}
        </h2>
      </Reveal>
      <div className="w-full flex justify-center items-center">
        <p className="text-xl text-center text-text-primary-light w-150">
          {HeadLine.SubTittle}
        </p>
      </div>
      <Reveal>
        <div className="w-full  flex flex-row mt-15">
          <div className="w-2/5 flex flex-col gap-y-10 items-center">
            <h3 className="text-7xl font-bold ">
              {PhaseTittle.map(({ Item }) => {
                return Item;
              })}
            </h3>
            <p className="text-xl text-justify text-text-primary-light pl-5 w-9/10">
              {Phase.Text}
            </p>
            <div className="bg-bg-yes rounded-full p-2 pr-4 pl-8 relative border-2 border-border-yes">
              <div className="bg-yes h-[10px] w-[10px] rounded-full absolute top-[calc(50%-5px)] left-3.5"></div>
              <p className="text-text-primary text-lg">{Status}</p>
            </div>
          </div>
          <div className="w-3/5 flex flex-col justify-center items-center gap-y-10">
            {Contacts.map(({ Name, Link: { Label, Href }, Icon }, index) => {
              return (
                <Link href={Href} target="_blank" key={index}>
                  <div className="w-150 bg-bg-light border-2 border-border-light flex flex-row py-4 px-5 rounded-3xl justify-start items-center gap-x-10 relative cursor-pointer hover:scale-110 transition-all ease-in">
                    <div className=" bg-primary rounded-full p-3">
                      <Icon className="w-8 h-8 text-text-secondary " />
                    </div>
                    <div className="flex flex-col gap-y-1">
                      <h4 className="font-bold text-xl">{Name}</h4>
                      <p className="text-sm text-text-primary-light">{Label}</p>
                    </div>
                    <span className="absolute right-10 bg-bg-emphasis p-3 rounded-full">
                      <FaArrowRightLong className="text-3xl text-primary" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
