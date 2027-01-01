import type { StaticImageData } from "next/image";
import beyondTheBlue from "@/assets/projects/beyond-the-blue.webp";
import beyondTheContent from "@/assets/projects/beyond-the-content.webp";

export type Project = {
  name: string;
  subtitle?: string;
  year?: string;
  description: string;
  url: string;
  image: StaticImageData;
  centerImage?: boolean;
  stack: string[];
  featured?: boolean;
};

export const projects: Project[] = [
  {
    name: "Beyond The Content",
    subtitle: "Mozambique Voice Over Summit",
    year: "2026",
    description:
      "Official website for the first national event dedicated to the voice over industry in Mozambique, bringing together event details, panels and speakers, registration and FAQs.",
    url: "https://beyondthecontent.co.mz",
    image: beyondTheContent,
    stack: ["Next.js", "React"],
    featured: true,
  },
  {
    name: "BeyondtheBlue",
    subtitle: "NASA Space Apps Challenge",
    year: "2026",
    description:
      "A public web tool that turns NASA's SPHEREx infrared sky survey into short films, so anyone can spot stars and brown dwarfs that moved and see their spectra.",
    url: "https://beyondtheblue.onrender.com",
    image: beyondTheBlue,
    stack: ["Python", "FastAPI", "Astropy", "JavaScript"],
    featured: true,
  },
];
