import type { Metadata, ResolvingMetadata } from "next";
import { DesignWork } from "@/components/design/DesignWork";
import { PageShell } from "@/components/layout/PageShell";
import { Development } from "@/components/sections/Development";
import { MoreWorkIntroduction } from "@/components/sections/MoreWorkIntroduction";
import { HeaderBackToHome } from "@/components/work/HeaderBackToHome";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export async function generateMetadata(_props: unknown, parent: ResolvingMetadata): Promise<Metadata> {
  const metadata = pageMetadata({
    title: `More of my work | ${site.name}`,
    description: `Development and design projects by ${site.name}: websites, graphic design, presentations and technical drawings.`,
    path: "/projects",
  });
  const sharedImages = (await parent).openGraph?.images;

  return { ...metadata, openGraph: { ...metadata.openGraph, images: sharedImages } };
}

export default function ProjectsPage() {
  return (
    <PageShell dark headerCorner={<HeaderBackToHome />}>
      <MoreWorkIntroduction />
      <Development />
      <DesignWork />
    </PageShell>
  );
}
