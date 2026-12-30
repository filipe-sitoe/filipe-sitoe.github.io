import type { StaticImageData } from "next/image";
import allureBanner1 from "@/assets/projects/design/allure-banner-1.webp";
import allureBanner2 from "@/assets/projects/design/allure-banner-2.webp";
import drawingC15 from "@/assets/projects/design/drawing-c15.webp";
import drawingF11 from "@/assets/projects/design/drawing-f11.webp";
import drawingG25Isometric from "@/assets/projects/design/drawing-g25-isometric.webp";
import drawingG25Views from "@/assets/projects/design/drawing-g25-views.webp";
import jacmCover from "@/assets/projects/design/jacm-flores-cover.webp";
import jacmProfile from "@/assets/projects/design/jacm-flores-profile.webp";
import lizCertificate from "@/assets/projects/design/liz-course-certificate.webp";
import lizPoster from "@/assets/projects/design/liz-course-poster.webp";
import malitoLabel1l from "@/assets/projects/design/malito-label-1l.webp";
import malitoLabel500ml from "@/assets/projects/design/malito-label-500ml.webp";
import mbchBillboard from "@/assets/projects/design/mbch-billboard.webp";
import mbchMockup from "@/assets/projects/design/mbch-billboard-mockup.webp";
import strongMindsCover from "@/assets/projects/design/strong-minds-cover.webp";
import strongMindsLogo from "@/assets/projects/design/strong-minds-logo.webp";
import eltonMuthombene from "@/assets/projects/elton-muthombene.webp";
import type { Project } from "./projects";

/** Development section of the "More projects" page. Same fields as the homepage projects. */
export const developmentProjects: Project[] = [
  {
    name: "Elton Muthombene",
    subtitle: "Marketing & PR portfolio",
    description:
      "Portfolio website presenting the work and experience of a marketing and public relations professional.",
    url: "https://elton-cm.github.io/",
    image: eltonMuthombene,
    centerImage: true,
    stack: ["HTML", "CSS", "JavaScript"],
    featured: true,
  },
];

export type DesignPiece = {
  title: string;
  image: StaticImageData;
  /** Cut-out image: shown in its own shape, without rounded corners or an outline. */
  cutout?: boolean;
};

export type GraphicProject = {
  client: string;
  /** Text under the client's name. */
  caption: string;
  /** Shown side by side, in any proportion. */
  pieces: DesignPiece[];
};

export const graphicDesign: GraphicProject[] = [
  {
    client: "JACM Flowers",
    caption: "Cover image & profile picture",
    pieces: [
      { title: "Cover image", image: jacmCover },
      { title: "Profile picture", image: jacmProfile },
    ],
  },
  {
    client: "Allure Nail Studio",
    caption: "Banners",
    pieces: [
      { title: "Banner, option 1", image: allureBanner1 },
      { title: "Banner, option 2", image: allureBanner2 },
    ],
  },
  {
    client: "Liz Decorations & Flowers",
    caption: "Course poster & certificate",
    pieces: [
      { title: "Course poster", image: lizPoster },
      { title: "Course certificate", image: lizCertificate },
    ],
  },
  {
    client: "Maputo Boys Car Hospital",
    caption: "Billboard & mockup",
    pieces: [
      { title: "Billboard", image: mbchBillboard },
      { title: "Billboard mockup", image: mbchMockup },
    ],
  },
  {
    client: "Strong Minds",
    caption: "Facebook cover & logo",
    pieces: [
      { title: "Facebook cover", image: strongMindsCover },
      { title: "Logo", image: strongMindsLogo },
    ],
  },
  {
    client: "Malito",
    caption: "500 ml & 1 L labels",
    pieces: [
      { title: "500 ml label", image: malitoLabel500ml, cutout: true },
      { title: "1 L label", image: malitoLabel1l, cutout: true },
    ],
  },
];

// Not `import: "default"`: Turbopack returns undefined for images with it (Next.js 16.4).
const slideModules = import.meta.glob<{ default: StaticImageData }>("/src/assets/projects/design/slides/**/*.webp", {
  eager: true,
});

/** Every image in src/assets/projects/design/slides/<folder>/, ordered by file name (01.webp, 02.webp…). */
function slidesIn(folder: string) {
  const slides = Object.entries(slideModules)
    .filter(([path]) => path.includes(`/slides/${folder}/`))
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([, module]) => module.default);
  if (slides.length === 0 || !slides.every(Boolean)) {
    throw new Error(`Could not load the slides in src/assets/projects/design/slides/${folder}`);
  }
  return slides;
}

export type Presentation = {
  name: string;
  event: string;
  /** The first slide is the cover. */
  slides: StaticImageData[];
};

export const presentations: Presentation[] = [
  {
    name: "BeyondtheBlue",
    event: "NASA Space Apps Challenge",
    slides: slidesIn("nasa-space-apps-challenge"),
  },
  {
    name: "SUSTAPRINT",
    event: "African Inclusive Digital Industries",
    slides: slidesIn("african-inclusive-digital-industries"),
  },
  {
    name: "Fin-Shield",
    event: "M-Pesa FinTalks",
    slides: slidesIn("m-pesa-fintalks"),
  },
  {
    name: "SaúdeFila+",
    event: "Digital Health Hackathon",
    slides: slidesIn("hackathon-de-saude-digital"),
  },
];

export const technicalDrawings: DesignPiece[] = [
  { title: "Isometric view", image: drawingG25Isometric },
  { title: "Orthographic projections", image: drawingG25Views },
  { title: "Dimensioned part drawing", image: drawingC15 },
  { title: "Three-view drawing", image: drawingF11 },
];
