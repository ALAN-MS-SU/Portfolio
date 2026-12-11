import { IoCloseOutline } from "react-icons/io5";
import { NavButtons } from "../Shared/NavButtons";
import { Button } from "../Shared/Button";
import { useRouter } from "next/navigation";
import { Dispatch, RefObject, SetStateAction } from "react";
import { Items } from "@/Model/@Types";
import { FilterPop } from "@/Constants/Filter";

export function PoPapFilter({
  Bg,
  FilterOptions,
  OpenFilter,
  FilterItems,
  Filters,
  SetFilter,
  SetPagination,
}: {
  Bg: RefObject<HTMLDivElement | null>;
  FilterItems: Items[];
  OpenFilter: () => void;
  Filters: RefObject<string[]>;
  SetFilter: Dispatch<SetStateAction<string[]>>;
  SetPagination: Dispatch<SetStateAction<number>>;
  FilterOptions: RefObject<HTMLDivElement | null>;
}) {
  const { Buttons } = FilterPop;
  const Router = useRouter();
  return (
    <>
      <div
        ref={Bg}
        className="block fixed z-30 w-full h-screen bg-gray-500 top-0 opacity-30"
      ></div>

      <div
        ref={FilterOptions}
        className={
          "fixed block flex-col justify-start bg-bg-light md:right-[calc(50%-26.25rem)] top-[calc(50%-18.75rem)] md:px-4 px-2 pb-4 rounded-2xl @container md:w-210 w-29/30 h-150 overflow-y-scroll z-40 shadow-2xl shadow-primary"
        }
      >
        <IoCloseOutline
          className="sticky text-no cursor-pointer bg-transparent border-no border-2 rounded-full hover:bg-no hover:text-text-secondary @sm:min-h-10 min-h-7 @sm:min-w-10 min-w-7 top-4 left-full p-1 transition-colors ease-in"
          onClick={OpenFilter}
        />
        {FilterItems.map(({ Name, Items, Icon }, index) => {
          return (
            <div
              className="w-full flex flex-col justify-around border-b-2 border-bg-emphasis pb-5"
              key={index}
            >
              <div
                className={`flex flex-row justify-center items-center h-12 gap-x-5 ${index !== 0 ? "mt-5" : ""}`}
              >
                <Icon className="text-primary h-12 w-12" />
                <span className="text-start font-bold w-full h-full flex items-center text-xl">
                  {Name}
                </span>
              </div>
              <NavButtons Values={Items} Filters={Filters} />
            </div>
          );
        })}
        <div className="flex flex-row justify-around">
          <Button
            Text={Buttons.Clear}
            className="mt-5"
            onClick={() => {
              const boxes = Array.from(document.querySelectorAll(".box"));
              boxes.forEach((Box) => {
                Box.classList.remove("animate-box-in");
                Box.classList.add("animate-box-out");
              });
              OpenFilter();
              setTimeout(() => {
                boxes.forEach((Box) => {
                  Box.classList.remove("animate-box-out");
                  Box.classList.add("animate-box-in");
                });
                Filters.current = [];
                SetFilter([]);
                SetPagination(0);
                Router.replace(`/#Projects`);
              }, 500);
            }}
          />
          <Button
            Text={Buttons.Submit}
            className="mt-5"
            onClick={() => {
              const boxes = Array.from(document.querySelectorAll(".box"));
              boxes.forEach((Box) => {
                Box.classList.remove("animate-box-in");
                Box.classList.add("animate-box-out");
              });
              OpenFilter();
              setTimeout(() => {
                boxes.forEach((Box) => {
                  Box.classList.remove("animate-box-out");
                  Box.classList.add("animate-box-in");
                });
                SetFilter(Filters.current);
                SetPagination(0);
                Router.replace(
                  `/?${Filters.current.map((filter, index) => {
                    if (index == Filters.current.length - 1)
                      return `${index}=${filter}`;
                    return `${index}=${filter}&`;
                  })}#Projects`,
                );
              }, 500);
            }}
          />
        </div>
      </div>
    </>
  );
}
