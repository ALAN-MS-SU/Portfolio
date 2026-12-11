import { About } from "@/Model/@Types";
import { GoGear } from "react-icons/go";
import { LiaLaptopCodeSolid } from "react-icons/lia";
import { LuBlocks } from "react-icons/lu";
import { VscDeveloperTools } from "react-icons/vsc";

export const AboutUser: About = {
  Tittle: "Sobre Mim",
  HeadLine: "Desenvolvendo soluções #completas#, da interface à arquitetura.",
  ButtonEmphasis: "Ver meus projetos",
  About: [
    "Sou #Desenvolvedor Full Stack#, com quase 5 anos de estudos e desenvolvimento de projetos pessoais. Tenho maior afinidade com o #Back-End#, onde exploro a arquitetura, a lógica e as diferentes possibilidades de construção de sistemas.",
    "Trabalho com tecnologias como #TypeScript#, #Node.js#, #React# e #PostgreSQL#, desenvolvendo aplicações que integram diferentes funcionalidades e resolvem problemas reais. No Front-End, priorizo interfaces funcionais, intuitivas e responsivas, enquanto no Back-End busco construir estruturas organizadas, eficientes e bem fundamentadas. Acredito que compreender como os sistemas funcionam é mais importante do que dominar ferramentas específicas. Essa visão me permite adaptar-me a diferentes tecnologias, compreender novos desafios e desenvolver soluções completas.",
  ],
  Emphasis: {
    Tittle: "Soluções para problemas reais",
    Describe:
      "Desenvolvimento de soluções digitais que transformam ideias em ferramentas funcionais, desde sites e aplicações até APIs e sistemas de gerenciamento, com foco em resolver problemas reais, otimizar processos e entregar resultados.",
  },
  Cards: [
    {
      Name: "Full-Stack",
      Statistic: "Desenvolvimento Front-End e Back-End",
      Icon: LiaLaptopCodeSolid,
      Color: "primary",
    },
    {
      Name: "Back-End",
      Statistic: "	Arquitetura, lógica e regras de negócio",
      Icon: GoGear,
      Color: "secondary",
    },
    {
      Name: "5 anos",
      Statistic: "	Estudos e projetos pessoais em programação",
      Icon: VscDeveloperTools,
      Color: "third",
    },
    {
      Name: "Sistemas",
      Statistic: "Do planejamento à implementação",
      Icon: LuBlocks,
      Color: "primary",
    },
  ],
};
