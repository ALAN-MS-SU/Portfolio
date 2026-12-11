import { Mobile, Project, Web } from "@/Model/@Types";
import { LinkStyle } from "../Shared/Link";
import Link from "next/link";
import { ProjectPage } from "@/Constants/ProjectPage";

export function Links({
  Repository,
  URL,
  Download,
}: Partial<
  Pick<Project, "Repository"> & Pick<Web, "URL"> & Pick<Mobile, "Download">
>) {
  const {
    Links: {
      App,
      Site,
      Repository: { Label, Icon },
    },
    NoLinks,
  } = ProjectPage;
  return (
    <div className="flex flex-col justify-center items-center w-full gap-y-2">
      {!Repository && !URL && !Download && <p className="w-full h-full font-bold flex justify-center items-center sm:text-xl text-lg">{NoLinks}</p>}
      {Repository && (
        <Link
          className="flex w-60 flex-row bg-primary font-bold text-[100%] text-text-secondary py-2 rounded-full justify-center items-center gap-x-2 shadow-2xl  transition-all ease-in hover:bg-secondary"
          href={Repository}
        >
          <Icon className="w-8 h-8" />
          {Label}
        </Link>
      )}

      {URL && (
        <Link
          className="flex flex-row w-60 items-center justify-center bg-transparent text-primary font-semibold border-2 border-primary py-2 text-xl rounded-full gap-x-2 transition-all ease-in hover:bg-primary hover:text-text-secondary cursor-pointer"
          href={URL}
        >
          <Site.Icon /> {Site.Label}
        </Link>
      )}
      {Download && (
        <Link
          className="flex flex-row w-60 items-center justify-center bg-transparent text-primary font-semibold border-2 border-primary py-2 text-xl rounded-full gap-x-2 transition-all ease-in hover:bg-primary hover:text-text-secondary cursor-pointer"
          href={Download}
        >
          <App.Icon /> {App.Label}
        </Link>
      )}
    </div>
  );
}
