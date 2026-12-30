import Image from "next/image";
import { ArrowUpRightIcon } from "@/components/ui/icons";
import type { Project } from "@/content/projects";
import { cn } from "@/lib/cn";
import { revealDelay } from "@/lib/reveal";

const card =
  "group relative overflow-hidden rounded-2xl border shadow-[0_1px_2px_rgb(0_0_0/0.04)] transition-[box-shadow,border-color] duration-500 hover:shadow-[0_30px_60px_-30px_rgb(0_0_0/0.28)]";

const linkOverlay =
  "after:absolute after:inset-0 after:rounded-2xl tab-focus:outline-none tab-focus:after:outline-2 tab-focus:after:outline-offset-4 tab-focus:after:outline-focus";

/** Projects marked as `featured` as large cards, the rest in a grid below. `dark` makes the large cards black, for a black page. */
export function ProjectList({ projects, dark = false }: { projects: Project[]; dark?: boolean }) {
  const featured = projects.filter((project) => project.featured);
  const others = projects.filter((project) => !project.featured);

  return (
    <>
      <div className="mt-12 space-y-6">
        {featured.map((project) => (
          <FeaturedProject key={project.name} project={project} dark={dark} />
        ))}
      </div>

      {others.length > 0 && (
        <ul className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {others.map((project, index) => (
            <li key={project.name} data-reveal style={revealDelay(index * 120)} className="flex">
              <ProjectCard project={project} />
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

function Screenshot({ project, sizes }: { project: Project; sizes: string }) {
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

function FeaturedProject({ project, dark }: { project: Project; dark: boolean }) {
  const textColor = dark ? "text-white/60" : "text-muted";

  return (
    <article
      data-reveal
      className={cn(
        card,
        "grid grid-cols-1 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]",
        dark ? "border-white/15 bg-ink text-white hover:border-white/30" : "border-border bg-background",
      )}
    >
      {/* Stretches to the card's height when the text column is taller than the image;
          the explicit width stops the aspect ratio from widening it past its column. */}
      <div
        style={{ aspectRatio: `${project.image.width} / ${project.image.height}` }}
        className={cn(
          "relative w-full overflow-hidden lg:self-stretch",
          !dark && "border-b border-border bg-surface lg:border-r lg:border-b-0",
        )}
      >
        <Screenshot project={project} sizes="(min-width: 1152px) 670px, (min-width: 1024px) 60vw, 100vw" />
      </div>

      <div className="flex flex-col justify-center p-7 sm:p-9 lg:p-10">
        <h3 className="text-2xl font-semibold tracking-tight sm:text-3xl">
          <a href={project.url} target="_blank" rel="noopener noreferrer" className={linkOverlay}>
            {project.name}
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </h3>
        <p className={cn("mt-1.5", textColor)}>
          {[project.subtitle, project.year].filter(Boolean).join(" · ")}
        </p>
        <p className={cn("mt-5 leading-relaxed text-pretty", textColor)}>{project.description}</p>
        <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
          <p className={cn("text-sm", dark ? "text-white/60" : "text-subtle")}>{project.stack.join(" · ")}</p>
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

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className={cn(card, "flex w-full flex-col border-border bg-background")}>
      <div className="relative aspect-[16/10] overflow-hidden border-b border-border bg-surface">
        <Screenshot project={project} sizes="(min-width: 1024px) 340px, (min-width: 640px) 50vw, 100vw" />
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="text-lg font-semibold tracking-tight">
            <a href={project.url} target="_blank" rel="noopener noreferrer" className={linkOverlay}>
              {project.name}
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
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
