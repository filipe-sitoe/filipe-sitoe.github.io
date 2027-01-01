export const variantWidths = [320, 480, 640, 768, 960, 1280, 1600];

const importedPhoto = /\/_next\/static\/media\/(.+)\.(?:webp|png|jpe?g|avif)$/;

export function variantPath(src: string, width: number) {
  return src.replace(importedPhoto, `/images/$1-${width}.webp`);
}
