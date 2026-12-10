import { About, User } from "../Model/@Types";
import { FaLinkedin, FaGithubSquare } from "react-icons/fa";
import { VscDeveloperTools } from "react-icons/vsc";
import { HiOutlineRocketLaunch } from "react-icons/hi2";
import { FaPeopleGroup } from "react-icons/fa6";
import { LiaLaptopCodeSolid } from "react-icons/lia";
import { LuBlocks } from "react-icons/lu";
import { GoGear } from "react-icons/go";
import { Projects } from "./Projects";
export const GitUser: User = {
  Name: "Alan Martins",
  PhotoUrl: "https://avatars.githubusercontent.com/u/183554060?v=4",
  MainJobs: ["Sites", "Aplicativos", "APIs"],
  Acting: "Desenvolvedor Full-Stack",
  Available: "Disponível para novos projetos",
  Describe:
    "Transformo ideias e necessidades em soluções digitais funcionais, seguras e bem estruturadas. Sou desenvolvedor Full-Stack com foco em Back-End, atuando também no desenvolvimento de interfaces modernas e responsivas. Gosto de entender os desafios de cada projeto, encontrar soluções eficientes e construir sistemas que simplificam processos e geram valor. Estou sempre aprimorando minhas habilidades para entregar resultados cada vez melhores.",
  Buttons: {
    Projects: "Ver Projetos",
    Contacts: "Entrar em Contato",
  },
  Statistics: [
    {
      Name: "Anos de Estudos",
      Statistic: 5,
      Icon: VscDeveloperTools,
    },
    {
      Name: "Projetos Desenvolvidos",
      Statistic: Projects.length,
      Icon: HiOutlineRocketLaunch,
    },
    {
      Name: "Empresas Atendidas",
      Statistic: 1,
      Icon: FaPeopleGroup,
    },
  ],
};

export const AboutUser: About = {
  Tittle: "Sobre Mim",
  HeadLine: "Desenvolvendo soluções #completas#, da interface à arquitetura.",
  About: [
    "Sou #Desenvolvedor Full Stack#, com quase 5 anos de estudos e desenvolvimento de projetos pessoais. Tenho maior afinidade com o #Back-End#, onde exploro a arquitetura, a lógica e as diferentes possibilidades de construção de sistemas.",
    "Trabalho com tecnologias como #TypeScript#, #Node.js#, #React# e #PostgreSQL#, desenvolvendo aplicações que integram diferentes funcionalidades e resolvem problemas reais. No Front-End, priorizo interfaces funcionais, intuitivas e responsivas, enquanto no Back-End busco construir estruturas organizadas, eficientes e bem fundamentadas. Acredito que compreender como os sistemas funcionam é mais importante do que dominar ferramentas específicas. Essa visão me permite adaptar-me a diferentes tecnologias, compreender novos desafios e desenvolver soluções completas.",
  ],
  Emphasis: {
    Tittle: "Soluções para problemas reais",
    Describe:
      "Desenvolvimento do sistema Espaço Terapêutico Cleide Mendes, uma plataforma que substituiu processos manuais baseados em anotações de caderno por ferramentas digitais de agendamento, gerenciamento de funcionários e controle financeiro.",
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
