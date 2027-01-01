import Image from "next/image";
import { ExternalLink } from "@/components/ui/ExternalLink";
import type { Project } from "@/content/projects";
import { cn } from "@/lib/cn";

export const projectCard =
  "group relative overflow-hidden rounded-2xl border shadow-[0_1px_2px_rgb(0_0_0/0.04)] transition-[box-shadow,border-color] duration-500 hover:shadow-[0_30px_60px_-30px_rgb(0_0_0/0.28)]";

export function ProjectLink({ project }: { project: Project }) {
  return (
    <ExternalLink
      href={project.url}
      className="after:absolute after:inset-0 after:rounded-2xl tab-focus:outline-none tab-focus:after:outline-2 tab-focus:after:outline-offset-4 tab-focus:after:outline-focus"
    >
      {project.name}
    </ExternalLink>
  );
}

export function ProjectScreenshot({ project, sizes }: { project: Project; sizes: string }) {
  return (
    <div className="reveal-settle absolute inset-0">
      <Image
        src={project.image}
        alt={`${project.name} website`}
        fill
        sizes={sizes}
        placeholder="blur"
        className={cn(
          "object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]",
          project.centerImage ? "object-top" : "object-left-top",
        )}
      />
    </div>
  );
}
