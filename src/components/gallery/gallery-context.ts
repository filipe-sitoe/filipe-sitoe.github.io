import { createContext } from "react";
import type { StaticImageData } from "next/image";

type OpenViewer = (image: StaticImageData, thumbnailUrl?: string) => void;

export const OpenViewerContext = createContext<OpenViewer>(() => {});
