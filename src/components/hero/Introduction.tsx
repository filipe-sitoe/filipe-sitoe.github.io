import { Container } from "@/components/layout/Container";
import { ButtonLink, buttonClass } from "@/components/ui/ButtonLink";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { ArrowRightIcon, FileTextIcon } from "@/components/ui/icons";
import { hero, site } from "@/content/site";
import { reveal } from "@/lib/reveal";

export function Introduction() {
  return (
    <div className="flex min-h-[calc(100svh-4rem)] flex-col justify-center border-t border-border">
      <Container className="py-16 text-center">
        <p {...reveal()} className="text-3xl font-semibold tracking-tight sm:text-4xl">
          {hero.greeting}
        </p>
        <p {...reveal(100)} className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-balance text-muted">
          {hero.intro}
        </p>
        <div {...reveal(200)} className="mt-9 flex flex-wrap justify-center gap-3">
          <ExternalLink href={site.cv} className={buttonClass("primary")}>
            <FileTextIcon />
            View CV
          </ExternalLink>
          <ButtonLink
            href={`tel:${site.phone.replaceAll(" ", "")}`}
            title={site.phone}
            variant="secondary"
            className="group"
          >
            Get in touch
            <ArrowRightIcon className="transition-transform duration-300 group-hover:translate-x-0.5" />
          </ButtonLink>
        </div>
      </Container>
    </div>
  );
}
