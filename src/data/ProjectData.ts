import capstoneImage from "../assets/Capstone.gif";

export type Project = {
  title: string;
  description: string;
  image?: string;
  technologies: string[];
  responsibilities?: string[];
  url: string;
};

export const projects: Project[] = [
  {
    title: "Capstone Project - Out Of Time",
    description:
      "Flight simulator inspired by Star Wars, with some physics features.",
    image: capstoneImage,
    technologies: ["Unreal Engine", "Blueprint", "C++"],
    responsibilities: [
      "Independently developed the core gameplay systems.",
      "Implemented teleport portal and time dilation mechanics.",
      "Developed enemy AI with breadcrumb-based navigation.",
      "Integrated C++ and Blueprint systems and debugged gameplay interactions.",
    ],
    url: "https://skywalker34.itch.io/out-of-time",
  },
  {
    title: "PathFinding3D",
    description:
      "A 3D pathfinding system developed in Unreal Engine using C++.",
    image: "https://opengraph.githubassets.com/1/username/repository",
    technologies: ["Unreal Engine", "C++"],
    responsibilities: [
      "Implemented 3D grid-based node generation.",
      "Developed node walkability detection using obstacle tags.",
      "Implemented six-directional neighbor detection.",
      "Created node visualization using Instanced Static Meshes.",
      "Implemented path smoothing by removing intermediate nodes when a direct line of travel is possible.",
    ],
    url: "https://github.com/skywalker34/PathFinding3D",
  },
  {
    title: "Midstone Project",
    description:
      "A game where players defend the planet by deploying fleets in strategic positions.",
    image: "https://opengraph.githubassets.com/1/username/repository",
    technologies: ["Unreal Engine", "Blueprint", "C++"],
    responsibilities: [
      "Implemented game physics system, including moving and rotation.",
      "Applied quaternion-based rotation calculations to handle object orientation.",
    ],
    url: "https://github.com/skywalker34/Midstone-Project",
  },
  {
    title: "Possession Protocol",
    description:
      "A 4-player split-screen co-op shooter featuring movement, shooting, and robot possession mechanics.",
    image:
      "https://img.itch.zone/aW1nLzIwODQ2Njk1LnBuZw==/original/nvvLEr.png",
    technologies: ["Unreal Engine", "Blueprint", "C++"],
    responsibilities: [
      "Implemented shooting mechanics and projectile interactions.",
      "Developed the shooting UI to provide players with visual feedback.",
    ],
    url: "https://marwan-e.itch.io/possession-protocol",
  },
  {
    title: "SpellzBoozled",
    description:
      "Global Game Jam - Make Me Laugh.",
    image:
      "https://img.itch.zone/aW1nLzE0ODcxOTg2LnBuZw==/315x250%23c/LN1H%2F%2F.png",
    technologies: ["Unity", "C#"],
    responsibilities: [
      "Led the development team during Global Game Jam.",
      "Primarily responsible for programming and implementing gameplay features.",
      "Coordinated development tasks and collaborated with team members.",
    ],
    url: "https://skywalker34.itch.io/spellzboozled",
  },
  {
    title: "COVID KILLER",
    description:
      "My first Unity game, independently developed as a third-person shooter where players avoid and destroy viruses.",
    image:
      "https://img.itch.zone/aW1nLzYzNDc5MzYucG5n/315x250%23c/YMRjm0.png",
    technologies: ["Unity", "C#"],
    responsibilities: [
      "Independently developed my first Unity game using C#.",
      "Implemented third-person shooting mechanics.",
      "Developed gameplay systems and enemy AI.",
    ],
    url: "https://skywalker34.itch.io/covid-killer",
  }
];