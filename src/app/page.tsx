import { PageShell } from "@/components/layout/PageShell";
import { PersonJsonLd } from "@/components/PersonJsonLd";
import { About } from "@/components/sections/About";
import { Hero } from "@/components/sections/Hero";
import { Work } from "@/components/sections/Work";

export default function HomePage() {
  return (
    <PageShell isHome>
      <Hero />
      <Work />
      <About />
      <PersonJsonLd />
    </PageShell>
  );
}
