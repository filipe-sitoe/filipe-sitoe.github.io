import type { StaticImageData } from "next/image";

export function loadInAdvance(image: StaticImageData) {
  new window.Image().src = image.src;
}
