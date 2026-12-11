import { RiGithubLine } from "react-icons/ri";
import { FiDownload } from "react-icons/fi";
import { FaGlobe } from "react-icons/fa";
export const ProjectPage = {
  Stack: "Tecnologias",
  HaveTeam: {
    Solo: "Solo",
    Team: "Equipe",
    Members: "Membros",
  },
  Links: {
    Site: { Label: "Ver o site", Icon: FaGlobe },
    App: { Label: "Baixar APK", Icon: FiDownload },
    Repository: { Label: "Ver o repositório", Icon: RiGithubLine },
  },
  NoLinks: "Sem links disponíveis.",
};
