import { readFile } from "node:fs/promises";
import { basename, join } from "node:path";
import type { StaticImageData } from "next/image";
import sharp from "sharp";
import { presentations } from "@/content/more-projects";
import { variantPath, variantWidths } from "@/lib/image-variants";

export const dynamic = "force-static";
export const dynamicParams = false;

const photos = import.meta.glob<{ default: StaticImageData }>(
  ["/src/assets/**/*.{webp,png,jpg,jpeg,avif}", "!/src/assets/projects/more projects/**"],
  { eager: true },
);

const shownOnlyInViewer = new Set(presentations.flatMap(({ slides }) => slides.slice(1).map(({ src }) => src)));

const variants = new Map(
  Object.entries(photos)
    .filter(([, { default: photo }]) => !shownOnlyInViewer.has(photo.src))
    .flatMap(([path, { default: photo }]) =>
      variantWidths.map((width) => [basename(variantPath(photo.src, width)), { path, width, photo }] as const),
    ),
);

export function generateStaticParams() {
  return Array.from(variants.keys(), (file) => ({ file }));
}

export async function GET(_request: Request, { params }: RouteContext<"/images/[file]">) {
  const variant = variants.get((await params).file);
  if (!variant) return new Response(null, { status: 404 });

  const original = await readFile(join(process.cwd(), variant.path));
  const body =
    variant.width < variant.photo.width || !variant.path.endsWith(".webp")
      ? await sharp(original)
          .autoOrient()
          .resize({ width: variant.width, withoutEnlargement: true })
          .webp({ quality: 80, alphaQuality: 70, smartSubsample: true, effort: 4 })
          .toBuffer()
      : original;

  return new Response(new Uint8Array(body), { headers: { "Content-Type": "image/webp" } });
}
