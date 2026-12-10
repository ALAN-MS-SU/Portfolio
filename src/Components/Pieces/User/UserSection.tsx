"use client";
import { GitUser } from "@/Constants";
import { LinkStyle } from "../Shared/Link";
export function UserSection() {
  const { Name, Describe, Acting, Available, Statistics, Buttons } = GitUser;
  return (
    <section
      id="Initiation"
      className="flex flex-col justify-center items-center 2xl:gap-y-10 md:gap-y-15 gap-y-10 sm:gap-y-5 mt-[30px] min-h-screen relative w-full px-2"
    >
      <div className="bg-bg-yes rounded-full p-2 pr-4 pl-8 relative animate-user [animation-delay:800ms] opacity-0 border-2 border-border-yes">
        <div className="bg-yes lg:h-2.5 lg:w-2.5 w-3 h-3 rounded-full absolute lg:top-[calc(50%-5px)] top-[calc(50%-.375rem)] left-3.5"></div>
        <p className="text-text-primary lg:text-sm text-lg">{Available}</p>
      </div>
      <div className="flex flex-col justify-center items-center gap-y-5 z-10">
        <h1 className="xl:text-7xl md:text-8xl sm:text-7xl text-6xl font-bold font-name tracking-widest text-text-primary text-justify animate-user [animation-delay:100ms] opacity-0">
          {Name}
        </h1>
        <h2 className="xl:text-5xl md:text-6xl sm:text-5xl text-4xl opacity-0 p-4 font-semibold text-transparent bg-clip-text bg-gradient-to-tl from-primary to-tittle-secondary text-justify animate-user [animation-delay:400ms]">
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
      <p className="md:text-xl text-2xl md:w-210 w-full text-center text-text-primary-light animate-user opacity-0 [animation-delay:1100ms]">
        {Describe}
      </p>
      <div className="flex flex-row justify-center items-center gap-x-10 opacity-0 animate-user [animation-delay:1100ms]">
        <LinkStyle Href="/#Projects" Text={Buttons.Projects} />
        <LinkStyle Href="/#Contact" Text={Buttons.Contacts} />
      </div>
      <div className="flex sm:flex-row flex-col justify-center items-center sm:gap-x-10 gap-x-0 sm:gap-y-0 gap-y-5 opacity-0 animate-user [animation-delay:1100ms] w-full">
        {Statistics.map(({ Name, Statistic, Icon }, index) => {
          return (
            <div
              className="flex flex-col justify-around items-center border-2 border-primary rounded-2xl sm:w-50 w-full h-40  group hover:border-secondary transition-colors ease-in"
              key={index}
            >
              <Icon className="sm:text-4xl text-5xl text-primary group-hover:text-secondary transition-all ease-in" />
              <div className="flex flex-col justify-center items-center">
                <p className="sm:text-2xl text-3xl font-semibold">
                  {Statistic}
                </p>
                <p className="sm:text-sm text-lg font-semibold text-nowrap">
                  {Name}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
