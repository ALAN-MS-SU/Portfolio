import { GitUser } from "@/Constants";

export function JobsSection() {
  const { MainJobs } = GitUser;
  return (
    <section id="About" className="flex flex-row justify-center items-center gap-x-100 w-full min-h-screen">
      <h1 className="text-4xl font-bold">O que eu faço?</h1>
      <ul className="list-disc ">
        {MainJobs.map((Job, index) => {
          return (
            <li className={`text-3xl `} key={index}>
              {Job}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
