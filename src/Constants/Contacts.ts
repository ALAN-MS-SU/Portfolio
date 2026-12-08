import { IoMailOpenOutline } from "react-icons/io5";
import { TbBrandGithub } from "react-icons/tb";
import { FaLinkedinIn } from "react-icons/fa";
import { ImWhatsapp } from "react-icons/im";
export const ContactSec = {
  Tittle: "Contato",
  HeadLine: {
    Tittle: "Vamos #Conversar?#",
    SubTittle:
      "Tem um projeto em mente? Me manda uma mensagem! Será um prazer falar com você.",
  },
  Phase: {
    Tittle: "Vamos tirar uma ideia #do papel?#",
    Text: "Acredito que todo bom projeto começa com um desafio e termina com uma solução. Meu trabalho é transformar necessidades em sistemas funcionais, intuitivos e bem estruturados, desenvolvidos para simplificar processos, otimizar tarefas e gerar resultados. Se você procura alguém comprometido em transformar sua ideia em uma solução tecnológica, podemos começar essa conversa.",
  },
  Status: "Disponível para oportunidades",
  Contacts: [
    {
      Name: "Email",
      Link: {
        Label: "origin28baker@outlook.com",
        Href: "mailto:origin28baker@outlook.com",
      },
      Icon: IoMailOpenOutline,
    },
    {
      Name: "Github",
      Link: {
        Label: "github.com/ALAN-MS-SU",
        Href: "https://github.com/ALAN-MS-SU",
      },
      Icon: TbBrandGithub,
    },
    {
      Name: "LinkedIn",
      Link: {
        Label: "linkedin.com/in/alan-ms-su",
        Href: "https://www.linkedin.com/in/alan-ms-su/",
      },
      Icon: FaLinkedinIn,
    },
    {
      Name: "WhatsApp",
      Link: {
        Label: "+55 (11) 97035-0504",
        Href: "https://wa.me/5511970350504",
      },
      Icon: ImWhatsapp,
    },
  ],
};
