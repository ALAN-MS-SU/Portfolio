"use client";
import { RefObject } from "react";
import { Button } from "./Button";
import { IconUrl } from "@/Constants";
import Image from "next/image";
export function NavButtons({
  Values,
  Filters,
}: {
  Values: { Name: string; Icon: string }[];
  Filters: RefObject<string[]>;
}) {
  let On: boolean;
  return (
    <div className="flex flex-wrap gap-y-5 justify-start items-center sm:gap-x-[10px] gap-x-[5px] w-full  px-15">
      {Values.map((Item, index) => {
        On = Filters.current.some((filter) => {
          return filter === Item.Name;
        });
        return (
          <Button
            key={index}
            className={`transition-all ease-in flex flex-row justify-center items-center p-4 border-2 border-bg-emphasis rounded-2xl gap-x-5 group cursor-pointer hover:bg-primary ${
              On ? `bg-primary` : `bg-transparent`
            }`}
            onClick={(e) => {
              if (
                Filters.current.some((filter) => {
                  return filter === Item.Name;
                })
              ) {
                Filters.current = Filters.current.filter((filter) => {
                  return filter !== Item.Name;
                });
              } else {
                Filters.current.push(Item.Name);
              }
              e.currentTarget.classList.toggle("bg-transparent");
              e.currentTarget.classList.toggle("bg-primary");
              e.currentTarget.children
                .item(1)
                ?.classList.toggle("text-text-primary");
              e.currentTarget.children
                .item(1)
                ?.classList.toggle("text-text-secondary");
            }}
          >
            <Image
              height={0}
              width={0}
              src={`${IconUrl}${Item.Icon}`}
              alt={Item.Name}
              className="h-full w-12 rounded-lg"
            />
            <p
              className={`text-sm ${
                On ? `text-text-secondary` : `text-text-primary `
              }  font-semibold group-hover:text-text-secondary `}
            >
              {Item.Name}
            </p>
          </Button>
        );
      })}
    </div>
  );
}
