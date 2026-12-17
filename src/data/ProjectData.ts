import capstoneImage from "../assets/Capstone.gif";

export type Project = {
  title: string;
  description: string;
  image?: string;
  technologies: string[];
  url: string;
};

export const projects: Project[] = [
  {
    title: "Capstone Project - Out Of Time",
    description: "Flight simulator inspired by Star Wars, with some physics feature.",
    image: capstoneImage,
    technologies: ["Unreal Engine", "Blueprint", "C++"],
    url: "https://skywalker34.itch.io/out-of-time",
  },
  {
    title: "PathFinding3D",
    description: "A 3D pathfinding system developed in Unreal Engine using C++.",
    image: "https://opengraph.githubassets.com/1/username/repository",
    technologies: ["Unreal Engine", "C++"],
    url: "https://github.com/skywalker34/PathFinding3D",
  },
  {
    title: "Midstone Project",
    description: "A game where players have to defend the planet by deploying the fleets in different position",
    image: "https://opengraph.githubassets.com/1/username/repository",
    technologies: ["Unreal Engine", "Blueprint", "C++"],
    url: "https://github.com/skywalker34/Midstone-Project",
  },
  {
    title: "Possession Protocol",
    description: "In a world where humans lost control of their resource harvesting robots, four researchers have figured out how to remotely control or possess robots. Utilize movement, shooting and possession mechanics to traverse three levels in this 4 player, split-screen, CO-OP shooter with a focus on how you will utilize the possession mechanic throughout the level. Your goal is to get this possession program across robot infested land to the last surviving human settlement to stop the robot uprising.",
    image: "https://img.itch.zone/aW1nLzIwODQ2Njk1LnBuZw==/original/nvvLEr.png",
    technologies: ["Unreal Engine", "Blueprint", "C++"],
    url: "https://marwan-e.itch.io/possession-protocol",
  }
];