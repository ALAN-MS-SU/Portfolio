import { Project } from "../../../Model/@Types";
export function Tittle({ Name: { Tittle, SubTittle } }: Pick<Project, "Name">) {
  return (
    <div className="flex flex-col justify-start items-start mt-5">
      <h1 className="md:text-5xl sm:text-4xl text-3xl  text-text-primary text-start font-bold">
        {Tittle}
      </h1>
      <h2 className="text-lg text-text-primary-light font-semibold mt-3">
        {SubTittle}
      </h2>
      <div className="flex flex-row my-2">
        <div className="bg-primary h-1 w-25 rounded-l-full" />
        <div className="bg-secondary h-1 w-25" />
        <div className="bg-third h-1 w-25 rounded-r-full" />
      </div>
    </div>
  );
}
