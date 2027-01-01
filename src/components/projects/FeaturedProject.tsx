import { ArrowUpRightIcon } from "@/components/ui/icons";
import type { Project } from "@/content/projects";
import { cn } from "@/lib/cn";
import { sharpAt } from "@/lib/image-sizes";
import { reveal } from "@/lib/reveal";
import { projectCard, ProjectLink, ProjectScreenshot } from "./project-parts";

const sizes = `(min-width: 1024px) ${sharpAt(670)}, (min-width: 640px) calc(100vw - 4rem), calc(100vw - 2.5rem)`;

export function FeaturedProject({ project, dark }: { project: Project; dark: boolean }) {
  const { image, subtitle, year, description, stack } = project;
  const textColor = dark ? "text-white/60" : "text-muted";

  return (
    <article
      {...reveal()}
      className={cn(
        projectCard,
        "grid grid-cols-1 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]",
        dark ? "border-white/15 bg-ink text-white hover:border-white/30" : "border-border bg-background",
      )}
    >
      <div
        style={{ aspectRatio: `${image.width} / ${image.height}` }}
        className={cn(
          "relative w-full overflow-hidden lg:self-stretch",
          !dark && "border-b border-border bg-surface lg:border-r lg:border-b-0",
        )}
      >
        <ProjectScreenshot project={project} sizes={sizes} />
      </div>

      <div className="flex flex-col justify-center p-7 sm:p-9 lg:p-10">
        <h3 className="text-2xl font-semibold tracking-tight sm:text-3xl">
          <ProjectLink project={project} />
        </h3>
        <p className={cn("mt-1.5", textColor)}>{[subtitle, year].filter(Boolean).join(" · ")}</p>
        <p className={cn("mt-5 leading-relaxed text-pretty", textColor)}>{description}</p>
        <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
          <p className={cn("text-sm", dark ? "text-white/60" : "text-subtle")}>{stack.join(" · ")}</p>
          <span
            aria-hidden="true"
            className={cn(
              "inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium",
              dark ? "bg-white text-ink" : "bg-foreground text-background",
            )}
          >
            Visit website
            <ArrowUpRightIcon className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>
      </div>
    </article>
  );
}
