"use client";
import Link from "next/link";
import { Button } from "./Shared/Button";
import { FaArrowLeftLong } from "react-icons/fa6";
import { useRouter } from "next/navigation";
import { HeaderTexts } from "@/Constants/Header";

export function Header({ Animate = true }: { Animate?: boolean }) {
  const { Nav } = HeaderTexts;
  const Router = useRouter();
  return (
    <header
      className={`bg-primary p-5 fixed w-full top-0  z-50 ${Animate ? "[animation-delay: 700ms] animate-header translate-y-[-100%]" : ""} h-15 `}
    >
      <Button
        onClick={Router.back}
        className="absolute flex flex-row justify-center gap-x-3 outline-none items-center transition-colors ease-in border-2 border-text-secondary cursor-pointer p-3 rounded-full text-xl font-bold text-nowrap left-15 top-1.5 hover:bg-text-secondary group bg-transparent"
      >
        <FaArrowLeftLong className="w-full text-text-secondary group-hover:text-primary" />
      </Button>
      <nav className="h-full">
        <ul className="flex flex-row justify-center h-full items-center gap-x-10">
          {Nav.map(({ Href, Text }, index) => {
            return (
              <li
                className="text-text-secondary border-b-2 border-b-transparent hover:border-b-text-secondary transition-all ease-in"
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
