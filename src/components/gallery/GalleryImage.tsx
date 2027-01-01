"use client";

import { type MouseEvent, useContext } from "react";
import Image, { type StaticImageData } from "next/image";
import { cn } from "@/lib/cn";
import { OpenViewerContext } from "./gallery-context";
import { loadInAdvance } from "./load-in-advance";

type GalleryImageProps = { image: StaticImageData; alt: string; sizes: string; className?: string };

export function GalleryImage({ image, alt, sizes, className }: GalleryImageProps) {
  const openViewer = useContext(OpenViewerContext);

  function handleClick({ currentTarget }: MouseEvent<HTMLButtonElement>) {
    const thumbnail = currentTarget.querySelector("img");
    openViewer(image, thumbnail?.complete ? thumbnail.currentSrc : undefined);
  }

  return (
    <button
      type="button"
      aria-haspopup="dialog"
      onClick={handleClick}
      onPointerEnter={() => loadInAdvance(image)}
      className={cn("group block w-full cursor-zoom-in overflow-hidden", className)}
    >
      <Image
        src={image}
        alt={alt}
        sizes={sizes}
        placeholder="blur"
        style={{ aspectRatio: `${image.width} / ${image.height}` }}
        className="h-auto w-full transition-transform duration-700 ease-out group-hover:scale-[1.03]"
      />
    </button>
  );
}
