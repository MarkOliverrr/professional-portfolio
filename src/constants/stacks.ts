import type {
  backEndSkills,
  frontEndSkills,
  otherSkills,
  devOpsCloudSkills,
} from "../types";
import { 
  SiJavascript, 
  SiTypescript, 
  SiReact, 
  SiVuedotjs, 
  SiTailwindcss,
  SiNodedotjs,
  SiExpress,
  SiPhp,
  SiMongodb,
  SiMysql,
  SiFigma,
  SiGithub,
  SiGit,
  SiAmazon,
  SiGithubactions,
  SiRailway,
  SiSupabase
} from "react-icons/si";

export const frontEndStacks: frontEndSkills[] = [
  {
    name: "Javascript",
    icon: SiJavascript,
  },
  {
    name: "TypeScript",
    icon: SiTypescript,
  },
  {
    name: "React",
    icon: SiReact,
  },
  {
    name: "Vue.js",
    icon: SiVuedotjs,
  },
  {
    name: "Tailwind CSS",
    icon: SiTailwindcss,
  },
];

export const backEndStacks: backEndSkills[] = [
  {
    name: "Node.js",
    icon: SiNodedotjs,
  },
  {
    name: "Express.js",
    icon: SiExpress,
  },
  {
    name: "PHP",
    icon: SiPhp,
  },
  {
    name: "MongoDB",
    icon: SiMongodb,
  },
  {
    name: "MySQL",
    icon: SiMysql,
  },
];

export const otherStacks: otherSkills[] = [
  {
    name: "Figma",
    icon: SiFigma,
  },
  {
    name: "Github",
    icon: SiGithub,
  },
  {
    name: "Git",
    icon: SiGit,
  },
  {
    name: "AWS",
    icon: SiAmazon,
  },
  {
    name: "Github Actions",
    icon: SiGithubactions,
  },
  {
    name: "Railway",
    icon: SiRailway,
  },
  {
    name: "Supabase",
    icon: SiSupabase,
  },
];

export const devOpsCloudStacks: devOpsCloudSkills[] = [];
