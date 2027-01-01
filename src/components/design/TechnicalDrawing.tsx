import { Gallery } from "@/components/gallery/Gallery";
import { GalleryImage } from "@/components/gallery/GalleryImage";
import { technicalDrawings } from "@/content/more-projects";
import { cn } from "@/lib/cn";
import { sharpAt } from "@/lib/image-sizes";
import { reveal } from "@/lib/reveal";
import { imageEdge } from "./image-edge";

const sizes = `(min-width: 1024px) ${sharpAt(532)}, (min-width: 640px) 50vw, calc(100vw - 2.5rem)`;

export function TechnicalDrawing() {
  return (
    <Gallery label="Technical drawing" items={technicalDrawings}>
      <ul className="mt-8 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2">
        {technicalDrawings.map(({ title, image }, index) => (
          <li key={title} {...reveal((index % 2) * 120)}>
            <GalleryImage image={image} alt={title} sizes={sizes} className={cn("rounded-xl", imageEdge)} />
            <h4 className="mt-4 font-semibold tracking-tight">{title}</h4>
          </li>
        ))}
      </ul>
    </Gallery>
  );
}
