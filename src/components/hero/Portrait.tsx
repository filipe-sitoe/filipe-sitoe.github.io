import Image, { type StaticImageData } from "next/image";
import coder from "@/assets/hero/coder.webp";
import designer from "@/assets/hero/designer.webp";
import strokes from "@/assets/hero/strokes.webp";
import { cn } from "@/lib/cn";
import type { HeroLayer } from "./layer-styles";

const sizes = [
  "(min-width: 1280px) min(960px, 123vh)",
  "(min-width: 1024px) min(800px, 115vh)",
  "(min-width: 533px) 640px",
  "(min-resolution: 2.5dppx) calc((130vw - 3.25rem) * 0.7)",
  "calc(130vw - 3.25rem)",
].join(", ");

export function Portrait() {
  return (
    <div
      data-layer="portrait"
      className="relative left-1/2 z-10 mt-2 aspect-[4/3] w-[130%] max-w-[640px] -translate-x-1/2 sm:mt-6 lg:absolute lg:bottom-0 lg:mt-0 lg:h-[min(86%,37.5rem)] lg:w-auto lg:max-w-none xl:h-[min(92%,45rem)]"
    >
      <PortraitLayer layer="strokes" image={strokes} entrance="enter-left-behind" />
      <PortraitLayer
        layer="coderHalf"
        image={coder}
        alt="Portrait of Filipe Sitoe, half illustrated and half photographed"
        entrance="enter-right"
        className="[clip-path:inset(0_0_0_calc(50%-2px))]"
      />
      <PortraitLayer
        layer="designerHalf"
        image={designer}
        entrance="enter-left"
        className="[clip-path:inset(0_50%_0_0)]"
      />
    </div>
  );
}

type PortraitLayerProps = {
  layer: HeroLayer;
  image: StaticImageData;
  alt?: string;
  entrance: string;
  className?: string;
};

function PortraitLayer({ layer, image, alt = "", entrance, className }: PortraitLayerProps) {
  return (
    <div className={cn("absolute inset-0", entrance)}>
      <Image
        data-layer={layer}
        src={image}
        alt={alt}
        fill
        loading="eager"
        fetchPriority="high"
        sizes={sizes}
        className={cn("object-contain object-bottom", className)}
      />
    </div>
  );
}
