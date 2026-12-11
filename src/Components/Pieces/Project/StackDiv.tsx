"use client";
import { IconUrl } from "@/Constants";
import { Stack } from "@/Model/@Types";
import Image from "next/image";
export function StackDiv({ Technologies }: { Technologies: Stack[] }) {
  return (
    <div className="flex flex-wrap justify-center items-center w-full h-full gap-x-5 xl:gap-y-0 gap-y-5">
      {Technologies.map((Item, index) => {
        return (
          <div
            key={index}
            className={`flex flex-col w-35 justify-center items-center p-4 bg-bg-emphasis shadow-lg shadow-border-light rounded-2xl gap-y-2`}
          >
            <Image
              height={0}
              width={0}
              src={`${IconUrl}${Item.Icon}`}
              alt={Item.Name}
              className="h-full w-12 rounded-lg"
            />
            <p className={`text-sm text-text-primary font-semibold `}>
              {Item.Name}
            </p>
          </div>
        );
      })}
    </div>
  );
}
