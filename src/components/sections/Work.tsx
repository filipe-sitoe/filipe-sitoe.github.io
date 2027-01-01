import { Container } from "@/components/layout/Container";
import { ProjectList } from "@/components/projects/ProjectList";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MoreWork } from "@/components/work/MoreWork";
import { projects } from "@/content/projects";

export function Work() {
  return (
    <section id="work" aria-labelledby="work-title" className="scroll-mt-16 bg-surface">
      <Container className="py-16 lg:py-24">
        <SectionHeading id="work-title" className="text-muted">
          Selected work
        </SectionHeading>

        <ProjectList projects={projects} />
        <MoreWork />
      </Container>
    </section>
  );
}
