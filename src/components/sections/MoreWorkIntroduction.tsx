import { Container } from "@/components/layout/Container";
import { Orbit } from "@/components/ui/Orbit";
import { darkPill } from "@/components/ui/pill";
import { BackToHome } from "@/components/work/BackToHome";
import { WorkCard } from "@/components/work/WorkTransition";
import { cn } from "@/lib/cn";

const categories = [
  { href: "#development", label: "Development" },
  { href: "#graphic-design", label: "Graphic design" },
  { href: "#presentation-design", label: "Presentation design" },
  { href: "#technical-drawing", label: "Technical drawing" },
];

export function MoreWorkIntroduction() {
  return (
    <WorkCard>
      <div className="-mt-px flex min-h-[calc(100svh-4rem+1px)] flex-col justify-center">
        <Container className="py-16 text-center">
          <BackToHome />
          <h1 className="mt-6 text-[clamp(2.5rem,1.5rem+4vw,4.5rem)] leading-none font-semibold tracking-[-0.045em]">
            More of my work
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-balance text-white/60">
            A wider selection of projects in development and design.
          </p>
          <ul className="mt-9 flex flex-wrap justify-center gap-3">
            {categories.map(({ href, label }, index) => (
              <li key={href}>
                <a href={href} className={cn(darkPill, "group relative h-10 px-5 text-[15px] font-medium")}>
                  {label}
                  <Orbit startMs={index * 2000} />
                </a>
              </li>
            ))}
          </ul>
        </Container>
      </div>
    </WorkCard>
  );
}
