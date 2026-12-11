"use client";
import Link from "next/link";
import { Button } from "./Button";
import { FaArrowLeftLong } from "react-icons/fa6";
import { useRouter } from "next/navigation";
import { HeaderTexts } from "@/Constants/Header";
import { LuMenu } from "react-icons/lu";
import { useState } from "react";
export function Header({ Animate = true }: { Animate?: boolean }) {
  const { Nav } = HeaderTexts;
  const [NavMobile, OpenNav] = useState(false);
  const Router = useRouter();
  return (
    <header
      className={`bg-primary fixed w-full top-0  z-50 ${Animate ? "[animation-delay: 700ms] animate-header translate-y-[-100%]" : ""} md:h-15 h-20`}
    >
      <Button
        onClick={Router.back}
        className="absolute flex flex-row justify-center gap-x-3 outline-none items-center transition-colors ease-in border-2 border-text-secondary cursor-pointer p-3 rounded-full text-xl font-bold text-nowrap left-15 md:top-[calc(50%-1.5rem)] top-[calc(50%-2rem)] hover:bg-text-secondary group bg-transparent"
      >
        <FaArrowLeftLong className=" text-text-secondary group-hover:text-primary md:w-5 md:h-5 w-8 h-8" />
      </Button>
      <LuMenu
        onClick={() => OpenNav(!NavMobile)}
        className="sm:hidden block w-15 h-15 text-text-secondary cursor-pointer absolute top-[calc(50%-1.875rem)] right-15"
      />

      <nav
        className={`sm:hidden overflow-hidden bg-primary md:mt-15 mt-20 w-full transition-[max-height,opacity] duration-700 ease-in-out rounded-b-xl ${
          NavMobile
            ? "max-h-[500px] opacity-100"
            : "max-h-0 opacity-0 pointer-events-none"
        }`}
      >
        <ul className="flex flex-col justify-center h-full border-t-2 border-t-text-secondary">
          {Nav.map(({ Href, Text }, index) => {
            return (
              <Link
                className={`text-text-secondary font-semibold md:text-lg text-4xl py-5 pl-10 group`}
                key={index}
                href={Href}
              >
                <p className=" group-hover:translate-x-5 transition-all ease-in">
                  {Text}
                </p>
              </Link>
            );
          })}
        </ul>
      </nav>

      <nav className="h-full sm:block hidden">
        <ul className="flex flex-row justify-center h-full items-center gap-x-10">
          {Nav.map(({ Href, Text }, index) => {
            return (
              <li
                className="text-text-secondary md:text-lg text-xl border-b-2 border-b-transparent hover:border-b-text-secondary transition-all ease-in"
                key={index}
              >
                <Link href={Href}>{Text}</Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
