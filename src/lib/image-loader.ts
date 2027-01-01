"use client";

import type { ImageLoaderProps } from "next/image";
import { variantPath } from "./image-variants";

export default function imageLoader({ src, width }: ImageLoaderProps) {
  return process.env.NODE_ENV === "production" ? variantPath(src, width) : `${src}?w=${width}`;
}
