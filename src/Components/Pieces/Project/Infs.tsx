import { Mobile, Project, Web } from "@/Model/@Types";
import { Tittle } from "./Tittle";
import { RxPeople, RxPerson } from "react-icons/rx";
import { Links } from "./Links";
import { IoCheckmarkOutline } from "react-icons/io5";
export function Infs({
  Features,
  Name,
  Team,
  Describe,
  Repository,
  URL,
  Flags,
  Download,
}: Pick<
  Project,
  "Team" | "Features" | "Name" | "Describe" | "Repository" | "Flags"
> &
  Pick<Web, "URL"> &
  Pick<Mobile, "Download">) {
  return (
    <div className="w-1/2">
      <div className="flex flex-row w-full gap-x-5">
        {Flags.map((Flag, index) => {
          return (
            <div
              className="bg-bg-emphasis flex flex-row justify-center items-center py-3 px-5 gap-x-3 rounded-full shadow-md shadow-secondary"
              key={index}
            >
              <Flag.Icon className="w-8 h-8" />
              <p className="font-bold text-sm">{Flag.Name}</p>
            </div>
          );
        })}
      </div>
      <Tittle Name={Name} />
      <div className="w-full">
        <p className="text-text-primary-light text-[105%] text-justify">
          &nbsp;&nbsp;{Describe.Full}
        </p>
      </div>
      <div className="w-full bg-bg-emphasis p-5 rounded-2xl mt-5">
        <ul className={" list-disc space-y-3"}>
          {Features.map((Feature, index) => {
            return (
              <li className="list-none" key={index}>
                <div className="flex flex-row gap-x-3">
                  <IoCheckmarkOutline className="w-7 h-7 text-text-secondary bg-primary rounded-full p-0.5" />
                  <p className="text-text-primary font-semibold">{Feature}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
      <div className="flex flex-row h-35 bg-bg-light rounded-2xl border-2 border-border-light mt-5 justify-start items-center relative">
        <div className="absolute h-9/10 left-[calc(50%-2px)] w-1 bg-border-light" />
        <div className="w-full flex flex-col justify-center items-center">
          <p
            className={`text-lg font-semibold flex flex-row justify-center items-center text-text-primary ${Team ? "right-3 relative" : ""} gap-x-3`}
          >
            <span>
              {Team ? (
                <RxPeople className={"w-9 h-9 text-primary"} />
              ) : (
                <RxPerson className={"w-9 h-9 text-primary"} />
              )}
            </span>
            {Team ? `Equipe` : "Solo"}
          </p>
          {Team && <p className="font-semibold text-xl">{`${Team} Membros`}</p>}
        </div>
        <Links Repository={Repository} URL={URL} Download={Download} />
      </div>
    </div>
  );
}
