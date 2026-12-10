import { Items, Mobile, Web } from "../Model/@Types";
import { FaCode } from "react-icons/fa6";
import { VscLayers } from "react-icons/vsc";
import { BsBox } from "react-icons/bs";
import { BsDatabase } from "react-icons/bs";
import { HiOutlineWrench } from "react-icons/hi2";
import { IoCodeSlash } from "react-icons/io5";
import { MdOutlineSmartphone, MdOutlineCalendarMonth } from "react-icons/md";
import { CiGlobe } from "react-icons/ci";
export const LengthDiv = 3;

export const ProjectSec = {
  Tittle: "Meus Projetos",
  HeadLine: "Projetos",
  Describe: "Confira alguns dos projetos que já desenvolvi.",
  NotFound: "Nada foi encontrado",
  FilterText: "Filtros",
};

export const Projects: (Web | Mobile)[] = [
  {
    Name: {
      Tittle: "Espaço Terapêutico Cleide Mendes",
      SubTittle: "Uma plataforma para simplificar a gestão de clínicas.",
    },
    Describe: {
      Smart: "Gestão completa para clínicas e consultórios.",
      Full: "Sistema de gestão desenvolvido para uma clínica real, projetado para substituir processos manuais e centralizar a administração do negócio em uma única Flagsaforma. Pacientes podem agendar, remarcar e cancelar consultas, enquanto funcionários acompanham atendimentos e gerenciam seus pacientes. A área administrativa oferece controle financeiro, gerenciamento de funcionários, salários e despesas, além de gráficos dinâmicos que facilitam a análise dos resultados da clínica. A segurança também é uma prioridade: o sistema conta com autenticação JWT, verificação em duas etapas (2FA) com códigos TOTP enviados por e-mail e Redis para gerenciamento de sessões, validações temporárias e limitação de requisições.",
    },
    Cover: "ETCM.png",
    Features: [
      "Autenticação segura com JWT e verificação em duas etapas (2FA)",
      "Controle de acesso por perfil: paciente, funcionário e administrador",
      "Agendamento, remarcação e cancelamento de consultas",
      "Geração automática de agendas conforme os horários de trabalho",
      "Painel administrativo com gráficos interativos e filtros",
      "Gestão de funcionários, salários e despesas",
      "Sistema de mensagens internas",
    ],
    Flags: [
      { Name: "Site", Icon: CiGlobe },
      { Name: "API", Icon: IoCodeSlash },
      { Name: "2025", Icon: MdOutlineCalendarMonth },
    ],
    Photo: "ETCM.jpeg",
    Repository: undefined,
    Technology: [
      { Name: "Next.js", Icon: "nextjs" },
      { Name: "TypeScript", Icon: "ts" },
      { Name: "PostgreSQL", Icon: "postgres" },
      { Name: "HTML", Icon: "html" },
      { Name: "CSS", Icon: "css" },
      { Name: "JavaScript", Icon: "js" },
      { Name: "Node.js", Icon: "nodejs" },
      { Name: "React", Icon: "react" },
      { Name: "Tailwind CSS", Icon: "tailwindcss" },
      { Name: "Redis", Icon: "redis" },
      { Name: "Git", Icon: "git" },
      { Name: "Docker", Icon: "docker" },
      { Name: "Jest", Icon: "jest" },
      { Name: "Google Cloud", Icon: "gcp" },
      { Name: "Figma", Icon: "figma" },
    ],
    Team: 5,
    URL: undefined,
  },
  {
    Name: {
      Tittle: "Authenticator JWT",
      SubTittle: "Segurança e controle de acesso em uma única API.",
    },
    Describe: {
      Smart: "API de autenticação com JWT e 2FA.",
      Full: "API de autenticação desenvolvida para oferecer gerenciamento de usuários com segurança e controle de acesso. Implementa autenticação baseada em JWT e verificação em duas etapas (2FA) utilizando códigos TOTP, compatíveis com aplicativos como Google Authenticator. Para simplificar a configuração, a API gera QR Codes automaticamente para vincular os autenticadores. O Redis complementa a arquitetura, gerenciando sessões e validações temporárias de forma eficiente.",
    },
    Cover: "AUJWT.png",
    Features: [
      "Autenticação e autorização com JWT",
      "Verificação em duas etapas (2FA) com códigos TOTP",
      "Compatibilidade com aplicativos autenticadores",
      "Geração automática de QR Codes para configuração do 2FA",
      "Cadastro, consulta, edição e remoção de usuários",
      "Gerenciamento de sessões e validações com Redis",
    ],
    Flags: [
      { Name: "API", Icon: IoCodeSlash },
      { Name: "2026", Icon: MdOutlineCalendarMonth },
    ],
    Photo: "AUJWT.png",
    Repository: "https://github.com/ALAN-MS-SU/Authenticator-JWT",
    Technology: [
      { Name: "Csharp", Icon: "cs" },
      { Name: ".NET", Icon: "dotnet" },
      { Name: "PostgreSQL", Icon: "postgres" },
      { Name: "Redis", Icon: "redis" },
      { Name: "Git", Icon: "git" },
      { Name: "Rider", Icon: "rider" },
    ],
    Team: false,
    URL: undefined,
  },
  {
    Name: {
      Tittle: "Calendário Etec",
      SubTittle: "Organização escolar direto no dispositivo.",
    },
    Flags: [
      { Name: "App", Icon: MdOutlineSmartphone },
      { Name: "2024", Icon: MdOutlineCalendarMonth },
    ],
    Photo: "EtecCalendar.png",
    Describe: {
      Smart: "Organização de turmas e eventos escolares.",
      Full: "Aplicativo desenvolvido durante meus estudos na Etec Paulistano para facilitar a organização de datas e eventos escolares. Pensado para auxiliar professores na rotina acadêmica, permite criar turmas e gerenciar compromissos diretamente pelo dispositivo. Construído com .NET 8, .NET MAUI e Csharp, o projeto utiliza XAML na construção da interface e armazenamento local para manter os dados disponíveis sem depender de um servidor.",
    },
    Cover: "Etec-Calendar.png",
    Features: [
      "Criação e gerenciamento de turmas",
      "Organização de datas e eventos escolares",
      "Operações completas de cadastro, consulta, edição e remoção (CRUD)",
      "Armazenamento local de informações",
      "Aplicativo mobile desenvolvido com .NET MAUI",
    ],
    Repository: "https://github.com/ALAN-MS-SU/Etec-Calendar",
    Download:
      "https://github.com/ALAN-MS-SU/Etec-Calendar/releases/download/APK/Etec-Calendario.apk",
    Team: false,
    Technology: [
      { Name: "Csharp", Icon: "cs" },
      { Name: ".NET", Icon: "dotnet" },
      { Name: "Git", Icon: "git" },
      { Name: "Apple", Icon: "apple" },
      { Name: "Visual Studio", Icon: "visualstudio" },
    ],
  },
  {
    Name: {
      Tittle: "User Control",
      SubTittle: "Controle de usuários com permissões bem definidas.",
    },
    Describe: {
      Smart: "Gerenciamento de usuários e permissões.",
      Full: "Sistema de gerenciamento de usuários com autenticação e autorização baseadas em permissões. Desenvolvido com Node.js, React e PostgreSQL, permite que usuários gerenciem suas próprias informações, enquanto administradores possuem acesso a recursos avançados de gerenciamento. A aplicação implementa diferentes níveis de acesso, operações completas de CRUD e proteção de senhas por hash. Também conta com regras específicas de autorização para impedir ações indevidas, como a exclusão de outros administradores.",
    },
    Cover: "User-Control.png",
    Features: [
      "Autenticação e autorização com JWT",
      "Controle de acesso baseado em papéis (administrador e usuário)",
      "Cadastro, consulta, edição e remoção de usuários",
      "Proteção de senhas com hash",
      "Regras de autorização para operações administrativas",
    ],
    Photo: "UserControl.png",
    Repository: "https://github.com/ALAN-MS-SU/User-Control/tree/main",
    Technology: [
      { Name: "HTML", Icon: "html" },
      { Name: "CSS", Icon: "css" },
      { Name: "JavaScript", Icon: "js" },
      { Name: "TypeScript", Icon: "ts" },
      { Name: "Node.js", Icon: "nodejs" },
      { Name: "React", Icon: "react" },
      { Name: "Next.js", Icon: "nextjs" },
      { Name: "Tailwind CSS", Icon: "tailwind" },
      { Name: "PostgreSQL", Icon: "postgres" },
      { Name: "Git", Icon: "git" },
      { Name: "Docker", Icon: "docker" },
      { Name: "Jest", Icon: "jest" },
    ],
    Flags: [
      { Name: "Site", Icon: CiGlobe },
      { Name: "API", Icon: IoCodeSlash },
      { Name: "2024", Icon: MdOutlineCalendarMonth },
    ],
    Team: false,
    URL: undefined,
  },
  {
    Name: {
      Tittle: "Movie Vote",
      SubTittle: "Uma experiência dinâmica de votação de filmes.",
    },
    Flags: [
      { Name: "Site", Icon: CiGlobe },
      { Name: "2024", Icon: MdOutlineCalendarMonth },
    ],
    Photo: "Urna.png",
    Describe: {
      Smart: "Sistema interativo de votação para filmes.",
      Full: "Flagsaforma de votação inspirada em sistemas de ranking de jogos, na qual usuários podem votar em seus filmes favoritos e acompanhar os resultados em tempo real. A interface atualiza automaticamente a visualização conforme novos votos são registrados, enquanto um gráfico apresenta a distribuição dos votos entre as opções. Um projeto focado na interação com o usuário, manipulação de dados e atualização dinâmica de interfaces.",
    },
    Cover: "Urna.png",
    Features: [
      "Sistema de votação por usuário",
      "Restrição de um voto por usuário",
      "Atualização dinâmica dos resultados",
      "Gráfico com a distribuição de votos",
      "Armazenamento de dados em memória",
    ],
    Repository: "https://github.com/ALAN-MS-SU/Urna",
    URL: "https://urna.vercel.app",
    Technology: [
      { Name: "HTML", Icon: "html" },
      { Name: "CSS", Icon: "css" },
      { Name: "JavaScript", Icon: "js" },
      { Name: "TypeScript", Icon: "ts" },
      { Name: "Node.js", Icon: "nodejs" },
      { Name: "React", Icon: "react" },
      { Name: "Next.js", Icon: "nextjs" },
      { Name: "Tailwind CSS", Icon: "tailwindcss" },
      { Name: "Git", Icon: "git" },
      { Name: "Docker", Icon: "docker" },
      { Name: "Jest", Icon: "jest" },
    ],
    Team: false,
  },
  {
    Name: {
      Tittle: "SN Hack Hub",
      SubTittle: "Uma comunidade para compartilhar hacks de Super Nintendo.",
    },
    Describe: {
      Smart: "Flagsaforma de compartilhamento de hack ROMs.",
      Full: "Flagsaforma desenvolvida para a comunidade de Super Nintendo, inspirada no SMW Central, que permite compartilhar, publicar e baixar hack ROMs de diferentes jogos. Os usuários podem criar contas, personalizar seus perfis e explorar conteúdos por meio de um sistema de busca. O projeto conta com validação de arquivos enviados e operações de gerenciamento de conteúdo. Desenvolvido com React no front-end e Express.js no back-end, também passou por uma migração de MySQL para PostgreSQL durante sua evolução.",
    },
    Cover: "HackROM.png",
    Features: [
      "Upload e download de hack ROMs de Super Nintendo",
      "Cadastro de usuários e personalização de perfis",
      "Gerenciamento de conteúdo com operações CRUD",
      "Sistema de busca de hack ROMs",
      "Interface responsiva",
      "Validação de tipos de arquivos enviados",
    ],
    Flags: [
      { Name: "Site", Icon: CiGlobe },
      { Name: "API", Icon: IoCodeSlash },
      { Name: "2024", Icon: MdOutlineCalendarMonth },
    ],
    Photo: "HackRoms.jpeg",
    Repository: "https://github.com/ALAN-MS-SU/hack-roms",
    Technology: [
      { Name: "HTML", Icon: "html" },
      { Name: "CSS", Icon: "css" },
      { Name: "JavaScript", Icon: "js" },
      { Name: "Node.js", Icon: "nodejs" },
      { Name: "React", Icon: "react" },
      { Name: "Express.js", Icon: "expressjs" },
      { Name: "MySQL", Icon: "mysql" },
      { Name: "Git", Icon: "git" },
    ],
    Team: false,
    URL: undefined,
  },
  {
    Name: {
      Tittle: "ToDo List",
      SubTittle: "Suas tarefas organizadas em qualquer lugar.",
    },
    Describe: {
      Smart: "Aplicativo mobile de gerenciamento de tarefas.",
      Full: "Aplicativo mobile para organização de tarefas, desenvolvido com React Native e Expo. Permite adicionar e remover atividades por meio de uma interface simples e intuitiva, mantendo os dados salvos localmente no dispositivo. Um projeto que explora o desenvolvimento multiFlagsaforma e a criação de experiências mobile com armazenamento local.",
    },
    Cover: "ToDoList.png",
    Features: [
      "Criação de novas tarefas",
      "Remoção de tarefas",
      "Interface simples e intuitiva",
      "Armazenamento local de dados",
      "Desenvolvimento multiFlagsaforma com React Native",
    ],
    Photo: "ToDoList.jpg",
    Repository: "https://github.com/ALAN-MS-SU/ToDoList",
    Technology: [
      { Name: "CSS", Icon: "css" },
      { Name: "JavaScript", Icon: "js" },
      { Name: "TypeScript", Icon: "ts" },
      { Name: "Node.js", Icon: "nodejs" },
      { Name: "React Native", Icon: "reactnative" },
      { Name: "Tailwind CSS", Icon: "tailwindcss" },
      { Name: "Git", Icon: "git" },
      { Name: "Expo", Icon: "expo" },
      { Name: "Apple", Icon: "apple" },
    ],
    Flags: [
      { Name: "App", Icon: MdOutlineSmartphone },
      { Name: "2025", Icon: MdOutlineCalendarMonth },
    ],
    Team: false,
    Download:
      "https://github.com/ALAN-MS-SU/ToDoList/releases/download/Apk/application-6590ae34-278d-463c-af30-68af453b4679.apk",
    URL: undefined,
  },
  {
    Name: {
      Tittle: "SU-API",
      SubTittle: "Explore o universo de Steven Universe por uma API REST.",
    },
    Describe: {
      Smart: "API REST pública sobre Steven Universe.",
      Full: "API pública e open source que disponibiliza dados sobre o universo de Steven Universe, incluindo personagens, Gems, fusões, armas e outros elementos da série do Cartoon Network. A aplicação organiza as informações em endpoints REST, permitindo consultas por categoria e buscas por nome. Desenvolvida com NestJS, utiliza Prisma como ORM e PostgreSQL para estruturar e consultar os dados, além de contar com migrações para manter a evolução do banco de dados organizada.",
    },
    Cover: "SU-API.png",
    Features: [
      "Endpoints REST públicos",
      "Busca de informações por nome",
      "Consulta de personagens, Gems, fusões, armas e outras categorias",
      "Organização de dados com Prisma ORM",
      "Migrações e gerenciamento do banco de dados",
      "Projeto open source",
    ],
    Flags: [
      { Name: "API", Icon: IoCodeSlash },
      { Name: "2025", Icon: MdOutlineCalendarMonth },
    ],
    Photo: "SU-API.png",
    Repository: "https://github.com/ALAN-MS-SU/su-api",
    Technology: [
      { Name: "JavaScript", Icon: "js" },
      { Name: "TypeScript", Icon: "ts" },
      { Name: "Node.js", Icon: "nodejs" },
      { Name: "NestJS", Icon: "nestjs" },
      { Name: "PostgreSQL", Icon: "postgres" },
      { Name: "Prisma", Icon: "prisma" },
    ],
    Team: false,
    URL: undefined,
  },
];
export const IconUrl = "https://skillicons.dev/icons?i=";
export const FilterItems: Items[] = [
  {
    Name: "Linguagens",
    Icon: FaCode,
    Items: [
      { Name: "JavaScript", Icon: "js" },
      { Name: "Csharp", Icon: "cs" },
    ],
  },
  {
    Name: "Frameworks",
    Icon: VscLayers,
    Items: [
      { Name: "Next.js", Icon: "nextjs" },
      { Name: ".NET", Icon: "dotnet" },
      { Name: "NestJS", Icon: "nestjs" },
      { Name: "Tailwind CSS", Icon: "tailwindcss" },
    ],
  },
  {
    Name: "Tipos",
    Icon: BsBox,
    Items: [
      { Name: "Site", Icon: "html" },
      { Name: "API", Icon: "htmx" },
      { Name: "App", Icon: "androidstudio" },
    ],
  },
  {
    Name: "Bancos de Dados",
    Icon: BsDatabase,
    Items: [
      { Name: "PostgreSQL", Icon: "postgres" },
      { Name: "Redis", Icon: "redis" },
    ],
  },
  {
    Name: "Ferramentas e Outros",
    Icon: HiOutlineWrench,
    Items: [
      { Name: "React", Icon: "react" },
      { Name: "TypeScript", Icon: "ts" },
      { Name: "Node.js", Icon: "nodejs" },
      { Name: "Git", Icon: "git" },
      { Name: "GitHub", Icon: "github" },
      { Name: "Docker", Icon: "docker" },
      { Name: "Jest", Icon: "jest" },
      { Name: "CSS", Icon: "css" },
      { Name: "Prisma", Icon: "prisma" },
    ],
  },
];
