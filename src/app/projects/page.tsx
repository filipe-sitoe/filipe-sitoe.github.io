import type { CSSProperties } from "react";
import type { Metadata, ResolvingMetadata } from "next";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { PageShell } from "@/components/layout/PageShell";
import { ProjectList } from "@/components/ProjectList";
import { DesignWork } from "@/components/sections/DesignWork";
import { ArrowLeftIcon } from "@/components/ui/icons";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { developmentProjects } from "@/content/more-projects";
import { site } from "@/content/site";

const title = `More projects | ${site.name}`;
const description = "Development and design projects by Filipe Sitoe: websites, graphic design, presentations and technical drawings.";

export async function generateMetadata(_props: unknown, parent: ResolvingMetadata): Promise<Metadata> {
  // A page's openGraph replaces the layout's completely, so the shared image is carried over.
  const images = (await parent).openGraph?.images;

  return {
    title,
    description,
    alternates: { canonical: "/projects" },
    openGraph: { type: "website", url: "/projects", siteName: site.name, title, description, locale: "en_US", images },
    twitter: { card: "summary_large_image", title, description },
  };
}

const categories = [
  { href: "#development", label: "Development" },
  { href: "#graphic-design", label: "Graphic design" },
  { href: "#presentation-design", label: "Presentation design" },
  { href: "#technical-drawing", label: "Technical drawing" },
];

export default function ProjectsPage() {
  return (
    <PageShell dark>
      {/* Fills the screen below the 4rem header. 1px of it sits under the header, so no line shows between them. */}
      <div className="-mt-px flex min-h-[calc(100svh-4rem+1px)] flex-col justify-center">
        <Container className="py-16 text-center">
          <Link
            href="/"
            data-back-home
            className="inline-flex items-center gap-1.5 text-[15px] text-white/60 transition-colors hover:text-white"
          >
            <ArrowLeftIcon className="size-4" />
            Back to home
          </Link>
          <h1 className="mt-6 text-[clamp(2.5rem,1.5rem+4vw,4.5rem)] leading-none font-semibold tracking-[-0.045em]">
            More projects
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-balance text-white/60">
            A wider selection of my work in development and design.
          </p>
          <ul className="mt-9 flex flex-wrap justify-center gap-3">
            {categories.map(({ href, label }, index) => (
              <li key={href}>
                <a
                  href={href}
                  className="group relative inline-flex h-10 items-center rounded-full border border-white/20 px-5 text-[15px] font-medium text-white/85 transition-colors hover:border-white hover:text-white"
                >
                  {label}
                <span
                  aria-hidden="true"
                  className="orbit transition-opacity group-hover:opacity-0"
                  style={{ "--orbit-delay": `${index * -2}s` } as CSSProperties}
                />
                </a>
              </li>
            ))}
          </ul>
        </Container>
      </div>

      {/* The page has one background, so sections only have space below them: the introduction already ends in
          empty space. The next one starts 5rem (6rem from lg) further down. */}
      <section id="development" aria-labelledby="development-title" className="scroll-mt-28">
        <Container className="pb-20 lg:pb-24">
          <SectionHeading id="development-title" className="text-white/60">
            Development
          </SectionHeading>
          <ProjectList projects={developmentProjects} dark />
        </Container>
      </section>

      <DesignWork />
    </PageShell>
  );
}
