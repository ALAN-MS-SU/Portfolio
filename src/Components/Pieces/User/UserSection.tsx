"use client"
import { GitUser } from "@/Constants";
import { LinkStyle } from "../Shared/Link";
export function UserSection() {
  const { Name, Describe, Acting, Available, Statistics } = GitUser;
  return (
    <section
      id="Initiation"
      className="flex flex-col justify-center items-center gap-y-15 xl:gap-x-[300px] lg:gap-x-[200px] md:gap-x-[100px] gap-x-[50px] mt-[30px] min-h-screen relative w-full"
    >
      <div className="bg-bg-yes rounded-full p-2 pr-4 pl-8 relative animate-user [animation-delay:800ms] opacity-0 border-2 border-border-yes">
        <div className="bg-yes h-[10px] w-[10px] rounded-full absolute top-[calc(50%-5px)] left-3.5"></div>
        <p className="text-text-primary text-sm">{Available}</p>
      </div>
      <div className="flex flex-col justify-center items-center gap-y-5 z-10">
        <h1 className="text-7xl font-bold font-name tracking-widest text-text-primary text-justify animate-user [animation-delay:100ms] opacity-0">
          {Name}
        </h1>
        <h2 className="text-5xl opacity-0 p-4 font-semibold text-transparent bg-clip-text bg-gradient-to-tl from-primary to-tittle-secondary text-justify animate-user [animation-delay:400ms]">
          {Acting}
        </h2>
      </div>
      {/* <div className="flex flex-col justify-center items-center">
         <Image
          src={PhotoUrl}
          width={300}
          height={300}
          alt="Photo"
          className="lg:w-[300px] lg:h-[300px] sm:w-[200px] sm:h-[200px] w-[150px] h-[150px] rounded-full border-[2px] border-text-primary bg-bg-light"
        /> 
         <h2 className="min-[1210px]:text-3xl min-[610px]:text-xl text-lg mb-[20px] text-text-primary font-bold text-justify">
          {Name}
        </h2> 
      </div> */}
      <p className="xl:text-xl lg:text-lg text-sm w-210 text-center text-text-primary-light animate-user opacity-0 [animation-delay:1100ms]">
        {Describe}
      </p>
      <div className="flex flex-row justify-center items-center gap-x-10 opacity-0 animate-user [animation-delay:1100ms]">
        <LinkStyle Href="/#Projects" Text="Ver Projetos" />
        <LinkStyle Href="/#Contact" Text="Entrar em Contato" />
      </div>
      <div className="flex flex-row justify-center items-center gap-x-10 opacity-0 animate-user [animation-delay:1100ms]">
        {Statistics.map(({ Name, Statistic, Icon }, index) => {
          return (
            <div
              className="flex flex-col justify-around items-center border-2 border-primary rounded-2xl w-50 h-40 group hover:border-secondary transition-colors ease-in"
              key={index}
            >
              <Icon className="text-4xl text-primary group-hover:text-secondary transition-all ease-in" />
              <div className="flex flex-col justify-center items-center">
                <p className="text-2xl font-semibold">{Statistic}</p>
                <p className="text-sm font-semibold text-nowrap">{Name}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
