import PROJECT_IMAGE from "../assets/projects/index";

const PROJECTS: IProjectInfo[] = [
  {
    id: 1,
    name: "Rolevia AI",
    icon: PROJECT_IMAGE.hamdard_icon,
    description: [
      "RoleviaAI is all about creating your own favorite AI characters. You can chat with them via text message, audio calls, and you can send voice messages as well. And for more projects visit my GitHub profile.",
    ],

    imgUrl: {
      light: PROJECT_IMAGE.hamdard_light,
      dark: PROJECT_IMAGE.hamdard_dark,
    },
    techStack: ["React Native", "JavaScript", "", "Firebase"],
    githubLink: "https://github.com/Abdull-Majeed/RoelviaAI",
    liveLink: "https://rolevia-ai.vercel.app/",
  },
];


export { PROJECTS };
