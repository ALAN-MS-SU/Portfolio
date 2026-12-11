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
    <section
      id="Contact"
      className="flex flex-col min-h-screen md:px-20 sm:px-10 px-5"
    >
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
        <h2 className="sm:text-6xl text-5xl text-center mb-5 font-bold">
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
        <div className="w-full flex 2xl:flex-row flex-col mt-15">
          <div className="2xl:w-2/5 w-full flex flex-col gap-y-10 items-center">
            <h3 className="lg:text-6xl md:text-5xl sm:text-4xl text-3xl font-bold ">
              {PhaseTittle.map(({ Item }) => {
                return Item;
              })}
            </h3>
            <p className="lg:text-xl text-lg text-justify text-text-primary-light 2xl:pl-5 pl-0 2xl:w-9/10 w-full">
              {Phase.Text}
            </p>
            <div className="bg-bg-yes rounded-full p-2 pr-4 pl-8 relative border-2 border-border-yes">
              <div className="bg-yes lg:h-2.5 lg:w-2.5 w-3 h-3 rounded-full absolute lg:top-[calc(50%-5px)] top-[calc(50%-.375rem)] left-3.5" />
              <p className="text-text-primary text-lg">{Status}</p>
            </div>
          </div>
          <div className="2xl:w-3/5 w-full mt-10 flex 2xl:flex-col sm:flex-wrap flex-col justify-center items-center gap-10">
            {Contacts.map(({ Name, Link: { Label, Href }, Icon }, index) => {
              return (
                <Link
                  href={Href}
                  className="sm:w-150 w-full"
                  target="_blank"
                  key={index}
                >
                  <div className=" w-full bg-bg-light border-2 border-border-light flex flex-row py-4 px-5 rounded-3xl justify-start items-center gap-x-10 relative cursor-pointer hover:scale-110 transition-all ease-in">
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
