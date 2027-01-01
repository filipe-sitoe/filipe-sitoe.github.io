import { Hero } from "@/components/hero/Hero";
import { PageShell } from "@/components/layout/PageShell";
import { About } from "@/components/sections/About";
import { PersonJsonLd } from "@/components/sections/PersonJsonLd";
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
