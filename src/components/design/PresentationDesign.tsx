import { Gallery } from "@/components/gallery/Gallery";
import { GalleryImage } from "@/components/gallery/GalleryImage";
import { ArrowRightIcon } from "@/components/ui/icons";
import { type Presentation, presentations } from "@/content/more-projects";
import { sharpAt } from "@/lib/image-sizes";
import { reveal } from "@/lib/reveal";

const coverSizes = `(min-width: 1024px) ${sharpAt(530)}, (min-width: 768px) 50vw, calc(100vw - 2.5rem)`;

export function PresentationDesign() {
  return (
    <ul className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
      {presentations.map((presentation, index) => (
        <li key={presentation.name} {...reveal((index % 2) * 120)} className="flex">
          <PresentationCard presentation={presentation} />
        </li>
      ))}
    </ul>
  );
}

function PresentationCard({ presentation: { name, event, slides } }: { presentation: Presentation }) {
  const [cover] = slides;
  const items = slides.map((image, index) => ({ image, title: name, detail: `Slide ${index + 1}` }));

  return (
    <article className="group relative flex w-full flex-col overflow-hidden rounded-2xl border border-white/15 transition-colors duration-500 hover:border-white/30">
      <Gallery label={`${name} slides`} items={items}>
        <GalleryImage
          image={cover}
          alt={`${name}, view the ${slides.length} slides`}
          sizes={coverSizes}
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
