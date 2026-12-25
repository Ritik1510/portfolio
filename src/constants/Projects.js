import Skills from "./Skills.jsx";
import asmsProjectBG from "../Assets/asms-profile-image_.png";
import AppleIntelligenceBG from "../Assets/appleanimation.webp";
import thinkWithoutLimitsImage from "../Assets/cropped-thinkwithoutlimits.png";
import asmsIcon from "../Assets/icon.svg";
import websocketIcon from "../Assets/websocket-icon.svg";
import { BsGithub } from "react-icons/bs";

const Projects = [
  {
    id: "twl",
    shortName: "TWL",
    icon: thinkWithoutLimitsImage,
    title: "Think Without Limits",
    image: thinkWithoutLimitsImage,
    timeline: "2026 - now",
    link: "https://thinkwithoutlimits.com/",
    repository: "https://thinkwithoutlimits.com/",
    Description:
      "An independent digital publication covering global news, technology, science, entertainment, and culture, built to help readers find useful stories and context.",
    otherLinks: [],
    tags: [
      { name: "Digital Publication", href: "https://thinkwithoutlimits.com/" },
      { name: "Global News", href: "https://thinkwithoutlimits.com/" },
      { name: "Technology & Culture", href: "https://thinkwithoutlimits.com/" },
    ],
  },
  {
    id: "asms",
    shortName: "ASMS",
    icon: asmsIcon,
    title:
      "Apartments & Society Management Software",
    image: asmsProjectBG,
    timeline: "2023 - now",
    link: "https://admin.thinkwithoutlimits.com",
    repoUrl: "https://github.com/moder-emissary-org/be-me",
    Description:
      "'Apartments & Society Management Software' is a web application designed to streamline the management of residential communities, providing tools for residents and administrators to enhance communication, maintenance, and overall living experience.",
    repository: "https://public-fe-me.vercel.app/",
    otherLinks: [
      {
        label: "GitHub",
        icon: BsGithub,
        url: "https://github.com/moder-emissary-org/be-me",
      },
    ],
    tags: [
      Skills.frameworks.React,
      Skills.frameworks.Tailwind,
      Skills.frameworks.Vite
    ],
  },
  {
    id: "websocket",
    shortName: "WebSocket",
    icon: websocketIcon,
    title: "WEB SOCKET BASED PROJECT",
    image: AppleIntelligenceBG,
    timeline: "past project",
    link: "#",
    repoUrl: "https://github.com/ritik1510/client-w3t",
    Description:
      "Animation requested by the server, rendered on the client side using web sockets for real-time communication.",
    repository: "https://client-assignment-web3task.vercel.app/",
    otherLinks: [
      {
        label: "GitHub",
        icon: BsGithub,
        url: "https://github.com/ritik1510/client-w3t",
      },
    ],
    tags: [
      Skills.frameworks.React,
      Skills.frameworks.Tailwind,
      Skills.frameworks.Vite
    ],
  }
];

export default Projects;
