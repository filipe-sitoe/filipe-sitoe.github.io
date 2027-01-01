import { Container } from "@/components/layout/Container";
import { hero, site } from "@/content/site";
import { cn } from "@/lib/cn";
import { geistMono } from "@/lib/geist-mono";
import { BackgroundCode } from "./BackgroundCode";
import { HeroStage } from "./HeroStage";
import { Introduction } from "./Introduction";
import { Portrait } from "./Portrait";

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className={cn("scroll-mt-16", geistMono.variable)}>
      <h1 id="hero-title" className="sr-only">
        {site.name}, {site.role}
      </h1>

      <HeroStage>
        <Container
          data-pointer-area
          className="relative pt-12 sm:pt-16 lg:h-[calc(100svh-4rem)] lg:min-h-[36rem] lg:max-h-[58rem] lg:pt-0 xl:max-w-7xl"
        >
          <BackgroundCode />

          <div className="grid grid-cols-2 gap-6 lg:contents">
            <div
              data-layer="designerText"
              className="lg:absolute lg:top-[20%] lg:left-8 lg:z-20 lg:w-[250px] xl:w-[290px]"
            >
              <div className="enter-text">
                <p className="text-[clamp(2.25rem,1.2rem+4vw,5rem)] leading-none font-bold tracking-[-0.05em] text-[#262626] lg:text-[clamp(4.25rem,9svh,6rem)]">
                  {hero.designer.title}
                </p>
                <HalfDescription>{hero.designer.text}</HalfDescription>
              </div>
            </div>

            <div
              data-layer="coderText"
              className="text-right lg:absolute lg:top-[20%] lg:right-8 lg:z-20 lg:w-[250px] lg:text-left xl:w-[290px]"
            >
              <div className="enter-text">
                <p className="font-mono text-[clamp(1.85rem,1rem+3.4vw,4.25rem)] leading-none font-medium tracking-[-0.07em] text-[#262626] lg:text-[clamp(3.6rem,7.6svh,5.1rem)]">
                  {hero.coder.title}
                </p>
                <HalfDescription>{hero.coder.text}</HalfDescription>
              </div>
            </div>
          </div>

          <Portrait />
        </Container>
      </HeroStage>

      <Introduction />
    </section>
  );
}

function HalfDescription({ children }: { children: string }) {
  return <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base lg:mt-5 lg:text-[17px]">{children}</p>;
}
