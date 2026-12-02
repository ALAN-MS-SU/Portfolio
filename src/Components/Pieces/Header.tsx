import { GitUser } from "@/Constants";
import Link from "next/link";

export function Header() {
  const { Name, Acting } = GitUser;
  const Nav = [
    { Href: "/#Initiation", Text: "Início" },
    { Href: "/#About", Text: "Sobre" },
    { Href: "/#Stack", Text: "Stack" },
    { Href: "/#Projects", Text: "Projetos" },
    { Href: "/#Contact", Text: "Contatos" },
  ];
  return (
    <header className="bg-primary p-5 fixed w-full top-0 z-20 translate-y-[-100%] animate-header [animation-delay:700ms]">
      {/* <h1 className="text-text-secondary font-bold text-center flex md:flex-row flex-col justify-center lg:text-4xl sm:text-2xl text-xl p-2">
        {Name}<span className="md:block hidden">&nbsp; | &nbsp;</span><span>{Acting}</span>
      </h1> */}
      <nav>
        <ul className="flex flex-row justify-center items-center gap-x-10">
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
