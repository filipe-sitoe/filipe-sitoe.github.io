import type { Project } from "@/content/projects";
import { reveal } from "@/lib/reveal";
import { FeaturedProject } from "./FeaturedProject";
import { ProjectCard } from "./ProjectCard";

type ProjectListProps = { projects: Project[]; dark?: boolean };

export function ProjectList({ projects, dark = false }: ProjectListProps) {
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
            <li key={project.name} {...reveal(index * 120)} className="flex">
              <ProjectCard project={project} />
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
