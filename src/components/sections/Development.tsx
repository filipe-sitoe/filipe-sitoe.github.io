import { Container } from "@/components/layout/Container";
import { ProjectList } from "@/components/projects/ProjectList";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { developmentProjects } from "@/content/more-projects";

export function Development() {
  return (
    <section id="development" aria-labelledby="development-title" className="scroll-mt-28">
      <Container className="pb-20 lg:pb-24">
        <SectionHeading id="development-title" className="text-white/60">
          Development
        </SectionHeading>
        <ProjectList projects={developmentProjects} dark />
      </Container>
    </section>
  );
}
