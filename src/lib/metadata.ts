import type { Metadata } from "next";
import { site } from "@/content/site";

type PageDetails = { title: string; description: string; path: string };

export function pageMetadata({ title, description, path }: PageDetails) {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", url: path, siteName: site.name, title, description, locale: "en_US" },
    twitter: { card: "summary_large_image", title, description },
  } satisfies Metadata;
}
