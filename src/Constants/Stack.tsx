import { TbDeviceDesktopAnalytics } from "react-icons/tb";
import { VscServer } from "react-icons/vsc";
import { BsDatabase } from "react-icons/bs";
import { HiOutlineWrenchScrewdriver } from "react-icons/hi2";
import { HiOutlineRocketLaunch } from "react-icons/hi2";
import { BsStars } from "react-icons/bs";
import { StackSec } from "@/Model/@Types/Stack";
export const StackSection: StackSec = {
  Tittle: "Minha Stack",
  HeadLine: "Tecnologias que #eu domino.#",
  Describe:
    "Desenvolvo aplicações completas, do Front-End ao Back-End, utilizando as melhores ferramentas do mercado.",
  Emphasis: {
    Icon: { First: HiOutlineRocketLaunch, Last: BsStars },
    Tittle: "Sempre aprendendo.",
    Describe:
      "Estou em constante evolução, explorando novas tecnologias e aprimorando minhas habilidades para desenvolver soluções cada vez melhores.",
  },
  Boxes: [
    {
      Name: "Front-End",
      Describe: "Interfaces modernas e responsivas.",
      Icon: TbDeviceDesktopAnalytics,
      Color: "primary",
      Stack: [
        {
          Name: "TypeScript",
          Icon: "ts",
        },

        {
          Name: "React",
          Icon: "react",
        },

        {
          Name: "Next.js",
          Icon: "nextjs",
        },
        {
          Name: "Tailwind CSS",
          Icon: "tailwindcss",
        },
      ],
    },
    {
      Name: "Back-End",
      Describe: "Lógica, APIs e regras de negócio.",
      Icon: VscServer,
      Color: "secondary",
      Stack: [
        {
          Name: "C#",
          Icon: "cs",
        },
        {
          Name: "NestJS",
          Icon: "nestjs",
        },
        {
          Name: "Node.js",
          Icon: "nodejs",
        },
      ],
    },
    {
      Name: "Banco de Dados",
      Describe: "Armazenamento, organização e gerenciamento de dados.",
      Icon: BsDatabase,
      Color: "third",
      Stack: [
        {
          Name: "PostgreSQL",
          Icon: "postgres",
        },
        {
          Name: "Redis",
          Icon: "redis",
        },
      ],
    },
    {
      Name: "Ferramentas",
      Describe: "Recursos essenciais para o desenvolvimento.",
      Icon: HiOutlineWrenchScrewdriver,
      Color: "primary",
      Stack: [
        {
          Name: "Docker",
          Icon: "docker",
        },
        {
          Name: "Git",
          Icon: "git",
        },

        {
          Name: "GitHub",
          Icon: "github",
        },
      ],
    },
  ],
};
