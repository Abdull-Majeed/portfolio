import ICONS from "../assets/tech stack/index";

const TECH_STACK: ITechStackInfo[] = [
  {
    id: 1,
    name: "Language",
    list: [
      {
        id: 1,
        name: "Python",
        icon: ICONS.python_icon,
        className: "md:w-20 md:h-20",
      },
      {
        id: 2,
        name: "Javascript",
        icon: ICONS.javascript_icon,
        className: "md:w-20 md:h-20",
      },
      {
        id: 3,
        name: "Java",
        icon: ICONS.java,
        className: "md:w-20 md:h-20",
      },
    ],
  },
  {
    id: 2,
    name: "Front-end",
    list: [
      {
        id: 1,
        name: "HTML5",
        icon: ICONS.html_icon,
        className: "md:w-[72px] md:h-[72px]",
      },
      {
        id: 2,
        name: "CSS3",
        icon: ICONS.css_icon,
        className: "md:w-[72px] md:h-[72px]",
      },
      { id: 3, name: "React", icon: ICONS.react_icon, className: "md:w-20 md:h-20" },
      { id: 4, name: "Shadcn", icon: ICONS.shadcn, className: "md:w-20 md:h-20" },
      {
        id: 5,
        name: "Tailwind",
        icon: ICONS.tailwind_icon,
        className: "md:w-20 md:h-20",
      },
    ],
  },
  {
    id: 3,
    name: "Backend",
    list: [
      {
        id: 1,
        name: "Nodejs",
        icon: ICONS.nodejs_icon,
        className: "md:w-20 md:h-20",
      },
      {
        id: 2,
        name: "Firebase",
        icon: ICONS.firebase_icon,
        className: "md:w-20 md:h-20",
      },
      {
        id: 3,
        name: "MySQL",
        icon: ICONS.mysql_icon,
        className: "md:w-20 md:h-20",
      },
    ],
  },
  {
    id: 4,
    name: "Database",
    list: [
      { id: 1, name: "MongoDB", icon: ICONS.mongodb_icon, className: "mr-8" },
      { id: 2, name: "MySQL", icon: ICONS.mysql_icon, className: "md:w-24 md:h-24" },
    ],
  },
  {
    id: 5,
    name: "Tools",
    list: [
      { id: 1, name: "Git", icon: ICONS.git_icon, className: "md:w-20 md:h-20" },
      {
        id: 2,
        name: "Github",
        icon: ICONS.github_icon,
        className: "md:w-20 md:h-20",
      },
      {
        id: 3,
        name: "VS Code",
        icon: ICONS.vscode_icon,
        className: "md:w-20 md:h-20",
      },
      {
        id: 4,
        name: "Figma",
        icon: ICONS.figma,
        className: "md:w-20 md:h-20",
      },
    ],
  },
];

export default TECH_STACK;
