import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { ProjectList } from "@/components/ProjectList";
import { buttonClass } from "@/components/ui/ButtonLink";
import { ArrowRightIcon } from "@/components/ui/icons";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { projects } from "@/content/projects";

export function Work() {
  return (
    <section id="work" aria-labelledby="work-title" className="scroll-mt-16 bg-surface">
      <Container className="py-16 lg:py-24">
        <SectionHeading id="work-title" className="text-muted">
          Selected work
        </SectionHeading>

        <ProjectList projects={projects} />

        <div data-reveal className="mt-12 text-center">
          <Link href="/projects" className={buttonClass("secondary")}>
            View more projects
            <ArrowRightIcon />
          </Link>
        </div>
      </Container>
    </section>
  );
}
