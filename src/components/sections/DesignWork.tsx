import type { CSSProperties } from "react";
import type { StaticImageData } from "next/image";
import { Gallery, GalleryImage } from "@/components/Gallery";
import { Container } from "@/components/layout/Container";
import { ArrowRightIcon } from "@/components/ui/icons";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  graphicDesign,
  presentations,
  technicalDrawings,
  type GraphicProject,
  type Presentation,
} from "@/content/more-projects";
import { cn } from "@/lib/cn";
import { revealDelay } from "@/lib/reveal";

/** Thin line over the edge, so pieces with a black background stand out from the page. */
const edge = "relative after:pointer-events-none after:absolute after:inset-0 after:rounded-[inherit] after:ring-1 after:ring-white/15 after:ring-inset";

export function DesignWork() {
  return (
    <section id="design" aria-labelledby="design-title" className="scroll-mt-28">
      {/* Little space below, because Contact adds its own. */}
      <Container className="pb-8">
        <SectionHeading id="design-title" className="text-white/60">
          Design
        </SectionHeading>

        <div className="mt-12 space-y-16 lg:space-y-18">
          <div id="graphic-design" className="scroll-mt-28">
            <CategoryTitle>Graphic design</CategoryTitle>
            <GraphicDesign />
          </div>
          <div id="presentation-design" className="scroll-mt-28">
            <CategoryTitle>Presentation design</CategoryTitle>
            <ul className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
              {presentations.map((presentation, index) => (
                <li key={presentation.name} data-reveal style={revealDelay((index % 2) * 120)} className="flex">
                  <PresentationCard presentation={presentation} />
                </li>
              ))}
            </ul>
          </div>
          <div id="technical-drawing" className="scroll-mt-28">
            <CategoryTitle>Technical drawing</CategoryTitle>
            <TechnicalDrawings />
          </div>
        </div>
      </Container>
    </section>
  );
}

function CategoryTitle({ children }: { children: string }) {
  return (
    <h3 data-reveal className="text-2xl font-semibold tracking-tight sm:text-3xl">
      {children}
    </h3>
  );
}

const proportion = (image: StaticImageData) => image.width / image.height;

/**
 * Pieces are never cropped: each row fills the width at a single height, with as many
 * clients as fit. Growing and shrinking by --ratio (width / height) keeps the heights equal.
 * --row is the height rows start from; a client alone in a row grows up to 1.6 times that.
 */
function GraphicDesign() {
  const items = graphicDesign.flatMap(({ client, pieces }) =>
    pieces.map(({ title, image }) => ({ image, title: client, detail: title })),
  );

  return (
    <Gallery label="Graphic design" items={items}>
      <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-10 [--row:clamp(9rem,23vw,18.5rem)]">
        {graphicDesign.map((project) => (
          <GraphicProjectItem key={project.client} project={project} />
        ))}
      </ul>
    </Gallery>
  );
}

function GraphicProjectItem({ project: { client, caption, pieces } }: { project: GraphicProject }) {
  const ratio = pieces.reduce((sum, { image }) => sum + proportion(image), 0);

  return (
    <li
      data-reveal
      style={{ "--ratio": ratio, "--gaps": `${(pieces.length - 1) * 0.75}rem` } as CSSProperties}
      className="w-full sm:w-auto sm:max-w-[calc(var(--ratio)*var(--row)*1.6+var(--gaps))] sm:shrink sm:grow-[calc(var(--ratio)*100)] sm:basis-[calc(var(--ratio)*var(--row)+var(--gaps))]"
    >
      <div className="flex flex-wrap gap-3 sm:flex-nowrap">
        {pieces.map(({ title, image, cutout }) => (
          <div
            key={title}
            style={{ "--ratio": proportion(image) } as CSSProperties}
            className="min-w-0 shrink grow-[calc(var(--ratio)*100)] basis-[calc(var(--ratio)*var(--row))]"
          >
            <GalleryImage
              image={image}
              alt={`${client}, ${title}`}
              // A cut-out is not clipped, so its edges stay whole when it grows on hover.
              className={cutout ? "overflow-visible!" : cn("rounded-xl", edge)}
            />
          </div>
        ))}
      </div>
      <h4 className="mt-4 font-semibold tracking-tight">{client}</h4>
      <p className="mt-0.5 text-[15px] text-white/60">{caption}</p>
    </li>
  );
}

function PresentationCard({ presentation }: { presentation: Presentation }) {
  const { name, event, slides } = presentation;
  const items = slides.map((image, index) => ({ image, title: name, detail: `Slide ${index + 1}` }));

  return (
    <article className="group relative flex w-full flex-col overflow-hidden rounded-2xl border border-white/15 transition-colors duration-500 hover:border-white/30">
      <Gallery label={`${name} slides`} items={items}>
        {/* The button covers the whole card. */}
        <GalleryImage
          image={slides[0]}
          alt={`${name}, view the ${slides.length} slides`}
          className="border-b border-white/15 after:absolute after:inset-0 after:rounded-2xl tab-focus:outline-none tab-focus:after:outline-2 tab-focus:after:-outline-offset-2 tab-focus:after:outline-focus"
        />
      </Gallery>
      <div className="p-6 sm:p-7">
        <div className="flex items-center justify-between gap-4">
          <h4 className="text-xl font-semibold tracking-tight">{name}</h4>
          <ArrowRightIcon className="size-[18px] shrink-0 text-white/60 transition duration-300 group-hover:translate-x-0.5 group-hover:text-white" />
        </div>
        <p className="mt-1 text-[15px] text-white/60">{event}</p>
      </div>
    </article>
  );
}

function TechnicalDrawings() {
  return (
    <Gallery label="Technical drawing" items={technicalDrawings}>
      <ul className="mt-8 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2">
        {technicalDrawings.map(({ title, image }, index) => (
          <li key={title} data-reveal style={revealDelay((index % 2) * 120)}>
            <GalleryImage image={image} alt={title} className={cn("rounded-xl", edge)} />
            <h4 className="mt-4 font-semibold tracking-tight">{title}</h4>
          </li>
        ))}
      </ul>
    </Gallery>
  );
}
