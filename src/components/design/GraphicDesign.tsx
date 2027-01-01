import type { CSSProperties } from "react";
import type { StaticImageData } from "next/image";
import { Gallery } from "@/components/gallery/Gallery";
import { GalleryImage } from "@/components/gallery/GalleryImage";
import { type DesignPiece, graphicDesign, type GraphicProject } from "@/content/more-projects";
import { cn } from "@/lib/cn";
import { sharpAt } from "@/lib/image-sizes";
import { reveal } from "@/lib/reveal";
import { imageEdge } from "./image-edge";

const SMALLEST_ROW = 144;
const TALLEST_ROW = 360;
const PIECE_GAP = 12;
const PHONE_MARGINS = 40;
const DESKTOP_WIDTH = 1088;

const items = graphicDesign.flatMap(({ client, pieces }) =>
  pieces.map(({ title, image }) => ({ image, title: client, detail: title })),
);

export function GraphicDesign() {
  return (
    <Gallery label="Graphic design" items={items}>
      <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-10 [--row:clamp(9rem,23vw,18.5rem)]">
        {graphicDesign.map((project) => (
          <ClientWork key={project.client} project={project} />
        ))}
      </ul>
    </Gallery>
  );
}

const proportion = ({ width, height }: StaticImageData) => width / height;

const totalProportion = (pieces: DesignPiece[]) => pieces.reduce((sum, { image }) => sum + proportion(image), 0);

function ClientWork({ project: { client, caption, pieces } }: { project: GraphicProject }) {
  const gaps = `${(pieces.length - 1) * 0.75}rem`;

  return (
    <li
      {...reveal()}
      style={{ "--ratio": totalProportion(pieces), "--gaps": gaps } as CSSProperties}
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
              sizes={pieceSizes(image, pieces)}
              className={cutout ? "overflow-visible!" : cn("rounded-xl", imageEdge)}
            />
          </div>
        ))}
      </div>
      <h4 className="mt-4 font-semibold tracking-tight">{client}</h4>
      <p className="mt-0.5 text-[15px] text-white/60">{caption}</p>
    </li>
  );
}

function pieceSizes(image: StaticImageData, pieces: DesignPiece[]) {
  const ratio = proportion(image);
  const total = totalProportion(pieces);
  const share = ratio / total;
  const sideBySideFrom = Math.ceil(total * SMALLEST_ROW + (pieces.length - 1) * PIECE_GAP + PHONE_MARGINS);

  return [
    `(min-width: 1024px) ${sharpAt(Math.min(ratio * TALLEST_ROW, share * DESKTOP_WIDTH))}`,
    `(min-width: 640px) min(${(ratio * 30).toFixed(1)}vw, ${(share * 100).toFixed(1)}vw)`,
    `(min-width: ${sideBySideFrom}px) calc((100vw - ${PHONE_MARGINS}px) * ${share.toFixed(2)})`,
    `calc(100vw - ${PHONE_MARGINS}px)`,
  ].join(", ");
}
