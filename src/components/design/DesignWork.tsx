import type { ReactNode } from "react";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { reveal } from "@/lib/reveal";
import { GraphicDesign } from "./GraphicDesign";
import { PresentationDesign } from "./PresentationDesign";
import { TechnicalDrawing } from "./TechnicalDrawing";

export function DesignWork() {
  return (
    <section id="design" aria-labelledby="design-title" className="scroll-mt-28">
      <Container className="pb-8">
        <SectionHeading id="design-title" className="text-white/60">
          Design
        </SectionHeading>

        <div className="mt-12 space-y-16 lg:space-y-18">
          <Category id="graphic-design" title="Graphic design">
            <GraphicDesign />
          </Category>
          <Category id="presentation-design" title="Presentation design">
            <PresentationDesign />
          </Category>
          <Category id="technical-drawing" title="Technical drawing">
            <TechnicalDrawing />
          </Category>
        </div>
      </Container>
    </section>
  );
}

type CategoryProps = { id: string; title: string; children: ReactNode };

function Category({ id, title, children }: CategoryProps) {
  return (
    <div id={id} className="scroll-mt-28">
      <h3 {...reveal()} className="text-2xl font-semibold tracking-tight sm:text-3xl">
        {title}
      </h3>
      {children}
    </div>
  );
}
