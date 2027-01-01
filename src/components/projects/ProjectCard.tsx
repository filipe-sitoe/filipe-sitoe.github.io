import { ArrowUpRightIcon } from "@/components/ui/icons";
import type { Project } from "@/content/projects";
import { cn } from "@/lib/cn";
import { sharpAt } from "@/lib/image-sizes";
import { projectCard, ProjectLink, ProjectScreenshot } from "./project-parts";

const sizes = `(min-width: 1024px) ${sharpAt(340)}, (min-width: 640px) 50vw, calc(100vw - 2.5rem)`;

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className={cn(projectCard, "flex w-full flex-col border-border bg-background")}>
      <div className="relative aspect-[16/10] overflow-hidden border-b border-border bg-surface">
        <ProjectScreenshot project={project} sizes={sizes} />
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="text-lg font-semibold tracking-tight">
            <ProjectLink project={project} />
          </h3>
          <span className="shrink-0 text-sm text-subtle tabular-nums">{project.year}</span>
        </div>
        <p className="mt-2 text-[15px] leading-relaxed text-pretty text-muted">{project.description}</p>
        <div className="mt-auto flex items-center justify-between gap-4 pt-6">
          <p className="text-sm text-subtle">{project.stack.join(" · ")}</p>
          <ArrowUpRightIcon className="size-[18px] shrink-0 text-subtle transition duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground" />
        </div>
      </div>
    </article>
  );
}
