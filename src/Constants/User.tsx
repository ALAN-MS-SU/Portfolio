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


