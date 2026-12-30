export const site = {
  name: "Filipe Sitoe",
  fullName: "Filipe Maianga Sitoe",
  role: "Designer & Full Stack Developer",
  location: "Maputo, Mozambique",
  description:
    "Designer and full stack developer based in Maputo, Mozambique. I design and build websites and web platforms, from the first sketch to the final line of code.",
  email: "filipemaiangasitoe@outlook.com",
  phone: "+258 84 623 8801",
  whatsapp: "https://wa.me/258846238801",
  linkedin: "https://www.linkedin.com/in/filipe-sitoe/",
  /** PDF in the public/ folder, opened in a new tab. */
  cv: `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/cv/Filipe-Sitoe-CV.pdf`,
};

export const hero = {
  designer: {
    title: "designer",
    text: "UI/UX designer who turns ideas into clean, intuitive interfaces.",
  },
  coder: {
    title: "<coder>",
    text: "Full stack developer who turns designs into fast, reliable web platforms.",
  },
  greeting: "Hi, I'm Filipe Sitoe.",
  intro:
    "I design and build websites and web platforms for companies and institutions in Mozambique, from the first sketch to the final line of code.",
};

export const disciplines = [
  {
    title: "Designer",
    text: "I design interfaces that are simple to use and pleasant to look at, with clear hierarchy and consistent details.",
    groups: [
      { label: "What I design", items: ["Websites", "Web apps", "UI/UX", "Prototypes"] },
      { label: "Tools", items: ["Figma", "Canva"] },
    ],
  },
  {
    title: "Developer",
    text: "I build the whole product, from data models and APIs to responsive interfaces, with clean and maintainable code.",
    groups: [
      { label: "Stack", items: ["React", "Next.js", "Tailwind CSS", "Node.js", "Spring Boot", "PostgreSQL", "MongoDB"] },
      { label: "Tools", items: ["Git", "Docker", "Postman"] },
    ],
  },
];

/** Shown below the disciplines in "What I do". Add more areas to a group's `items`. */
export const otherSkills = {
  title: "Other skills",
  text: "Beyond websites and web platforms, I also take on work in these areas.",
  groups: [
    { label: "Development", items: ["Mobile apps", "Computer vision systems"] },
    { label: "Design", items: ["Graphic design", "Technical drawing", "Presentation design"] },
  ],
};
