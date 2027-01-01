import { useState } from "react";
import Image from "next/image";
import type { GalleryItem } from "./Gallery";

type ViewerImageProps = { item: GalleryItem; thumbnailUrl?: string };

export function ViewerImage({ item: { image, title, detail }, thumbnailUrl }: ViewerImageProps) {
  const [isLoaded, setLoaded] = useState(false);

  return (
    <Image
      src={image}
      alt={detail ? `${title}, ${detail}` : title}
      unoptimized
      loading="eager"
      placeholder={image.blurDataURL && !thumbnailUrl ? "blur" : "empty"}
      onLoad={() => setLoaded(true)}
      style={{
        width: `min(100cqw, ${image.width / image.height} * 100cqh, ${image.width}px)`,
        background: thumbnailUrl && !isLoaded ? `url("${thumbnailUrl}") center / 100% 100%` : undefined,
      }}
      className="h-auto"
    />
  );
}
