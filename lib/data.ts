import type { IconType } from "react-icons";
import {
  SiDrupal,
  SiGit,
  SiJavascript,
  SiNextdotjs,
  SiNodedotjs,
  SiPhp,
  SiReact,
  SiTailwindcss,
  SiTypescript,
  SiVite,
  SiServerless,
  SiGrafana,
  SiSelenium,
  SiMui,
} from "react-icons/si";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import euroCardTile from "../app/assets/euro-card-tile.png";
import maydayCardTile from "../app/assets/mayday-card-tile.png";
import fleetCardTile from "../app/assets/fleet-card-tile.png";
import pcseCardTile from "../app/assets/pcse-card-tile.png";
import barnetCardTile from "../app/assets/barnet-card-tile.png";

export const site = {
  name: "Alex",
  role: "Front-end developer",
  tagline: "I build aesthetic, accessible interfaces for the modern web.",
  description:
    "Portfolio of AL, a React and TypeScript developer building fast, accessible, thoughtfully designed web apps.",
  location: "Newcastle, UK",
  email: "alexleech546@gmail.com",
};

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export const about = {
  paragraphs: [
    "I'm a front-end developer with around eight years in software. I got started through apprenticeships and have spent the time since building production React, TypeScript and Drupal projects.",
    "I care about the small things that make a site feel good to use: clear structure, performance driven, keyboard-friendly interactions and layouts that hold up on any screen.",
    "Away from the keyboard I'm usually keeping fit, walking the dog on the beach or watching the football.",
    {
      text: "I am also trying to learn German at the moment, we'll see how that goes.",
      translation:
        "Ich lerne gerade auch Deutsch – wir werden sehen, wie gut das läuft.",
    },
  ],
  stats: [
    { value: "8+", label: "Years in software" },
    { value: "React", label: "My specialty" },
    { value: "UK", label: "Based in Newcastle" },
  ],
};

export type Project = {
  cardImage?: { src: string | StaticImageData; alt: string };
  title: string;
  description: string;
  tags: string[];
  liveUrl: string;
  repoUrl?: string;
  accent: string;
};

export const projects: Project[] = [
  {
    title: "Currency Converter",
    description:
      "A fast, accessible converter that fetches live exchange rates, with clear loading and error states. Im still improving this off constructive feedback.",
    tags: ["Personal project", "React", "TypeScript", "REST API"],
    liveUrl: "https://github.com/alexleech20/Currency-converter",
    repoUrl: "https://github.com/alexleech20/Currency-converter",
    accent: "from-sage-200 to-sage-400",
  },
  {
    title: "Euro.greenflag.com",
    cardImage: {
      src: euroCardTile,
      alt: "test alt text",
    },
    description:
      "Green Flags online payment journey for European Breakdown Cover.",
    tags: [
      "React",
      "MUI V5",
      "Node.js",
      "Vite",
      "Worldpay",
      "Stripe",
      "Serverless",
      "REST API",
      "Resuable components",
      "AWS",
    ],
    liveUrl: "https://euro.greenflag.com",
    accent: "from-sage-100 to-sage-300",
  },
  {
    title: "Mayday.greenflag.com",
    cardImage: {
      src: maydayCardTile,
      alt: "test alt text",
    },
    description:
      "A customer facing breakdown cover purchase joruney for the Caravan and Motorhome Club Mayday product. ",
    tags: [
      "React",
      "MUI V5",
      "Node.js",
      "Vite",
      "Worldpay",
      "Stripe",
      "Serverless",
      "REST API",
      "Resuable components",
      "AWS",
    ],
    liveUrl: "https://mayday.greenflag.com",
    accent: "from-sage-300 to-sage-500",
  },
  {
    title: "Greenflag Fleet cover",
    cardImage: {
      src: fleetCardTile,
      alt: "test alt text",
    },
    description: "A insurance comparison site",
    tags: [
      "React",
      "MUI V5",
      "Worldpay",
      "Stripe",
      "Node.js",
      "Vite",
      "Serverless",
      "REST API",
      "Resuable components",
      "AWS",
    ],
    liveUrl: "https://businessbreakdowncover.greenflag.com",
    accent: "from-sage-300 to-sage-500",
  },
  {
    title: "Barnet council",
    cardImage: {
      src: barnetCardTile,
      alt: "test alt text",
    },
    description:
      "A content-managed site with custom theming, reusable blocks and a focus on editor experience.",
    tags: ["Drupal", "PHP", "AWS", "Grafana"],
    liveUrl: "https://barnet.gov.uk",
    accent: "from-sage-200 to-sage-500",
  },
  {
    title: "PCSE England",
    cardImage: {
      src: pcseCardTile,
      alt: "test alt text",
    },
    description:
      "A content-managed site purpose built using the NHS custom theme, reusable blocks and a focus on editor experience.",
    tags: ["Drupal", "PHP", "AWS", "Grafana", "GDS"],
    liveUrl: "https://pcse.england.nhs.uk",
    accent: "from-sage-200 to-sage-500",
  },
  {
    title: "Quote.greenflag.com",
    description:
      "A insurance comparison site only accessible through comparison creators.",
    tags: [
      "React",
      "MUI V5",
      "Worldpay",
      "Stripe",
      "Node.js",
      "Vite",
      "Serverless",
      "REST API",
      "Resuable components",
      "AWS",
    ],
    liveUrl: "https://quote.greenflag.com",
    accent: "from-sage-300 to-sage-500",
  },
];

export type Skill = { name: string; icon: IconType };

export const skills: Skill[] = [
  { name: "React", icon: SiReact },
  { name: "Next.js", icon: SiNextdotjs },
  { name: "TypeScript", icon: SiTypescript },
  { name: "JavaScript", icon: SiJavascript },
  { name: "Tailwind CSS", icon: SiTailwindcss },
  { name: "Node.js", icon: SiNodedotjs },
  { name: "PHP", icon: SiPhp },
  { name: "Drupal", icon: SiDrupal },
  { name: "Vite", icon: SiVite },
  { name: "Git", icon: SiGit },
  { name: "AWS", icon: SiServerless },
  { name: "Grafana", icon: SiGrafana },
  { name: "Selenium", icon: SiSelenium },
  { name: "MUI v5", icon: SiMui },
];

export const socials = [
  {
    label: "GitHub",
    href: "https://github.com/alexleech20",
    icon: FaGithub,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/alexander-l-96889817b/",
    icon: FaLinkedin,
  },
];
