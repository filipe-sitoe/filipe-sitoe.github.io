import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { disciplines, otherSkills } from "@/content/site";
import { cn } from "@/lib/cn";
import { reveal } from "@/lib/reveal";

const card = "rounded-2xl bg-surface p-8 sm:p-10";

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="scroll-mt-16">
      <Container className="py-16 lg:py-24">
        <SectionHeading id="about-title" className="text-muted">
          What I do
        </SectionHeading>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {disciplines.map(({ title, text, groups }, index) => (
            <article key={title} {...reveal(index * 140)} className={card}>
              <Summary title={title} text={text} />
              <SkillGroups groups={groups} className="mt-8" />
            </article>
          ))}

          <article {...reveal(disciplines.length * 140)} className={cn(card, "md:col-span-2")}>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-x-[104px]">
              <div>
                <Summary title={otherSkills.title} text={otherSkills.text} />
              </div>
              <SkillGroups groups={otherSkills.groups} className="md:border-t-0 md:pt-0" />
            </div>
          </article>
        </div>
      </Container>
    </section>
  );
}

function Summary({ title, text }: { title: string; text: string }) {
  return (
    <>
      <h3 className="text-2xl font-semibold tracking-tight">{title}</h3>
      <p className="mt-3 leading-relaxed text-pretty text-muted">{text}</p>
    </>
  );
}

type SkillGroupsProps = { groups: { label: string; items: string[] }[]; className: string };

function SkillGroups({ groups, className }: SkillGroupsProps) {
  return (
    <dl className={cn("space-y-5 border-t border-foreground/10 pt-6", className)}>
      {groups.map(({ label, items }) => (
        <div key={label}>
          <dt className="text-sm text-subtle">{label}</dt>
          <dd className="mt-2 text-[15px] leading-relaxed">{items.join(", ")}</dd>
        </div>
      ))}
    </dl>
  );
}
