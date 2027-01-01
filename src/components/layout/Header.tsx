import type { ReactNode } from "react";
import Link from "next/link";
import { LinkedInIcon } from "@/components/ui/icons";
import { site } from "@/content/site";
import { Container } from "./Container";

const sections = [
  { id: "work", label: "Work" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
];

type HeaderProps = { isHome: boolean; corner?: ReactNode };

export function Header({ isHome, corner }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 bg-ink text-white">
      {corner}
      <Container className="flex h-16 items-center justify-center gap-7 max-[359px]:gap-5 sm:gap-10">
        <nav aria-label="Main">
          <ul className="flex items-center gap-7 text-[15px] text-white/75 max-[359px]:gap-5 sm:gap-10">
            {sections.map(({ id, label }) => (
              <li key={id}>
                <SectionLink id={id} label={label} isOnThisPage={isHome || id === "contact"} />
              </li>
            ))}
          </ul>
        </nav>
        <span aria-hidden="true" className="h-4 w-px bg-white/20" />
        <a
          href={site.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn (opens in a new tab)"
          className="text-white/75 transition-colors hover:text-white"
        >
          <LinkedInIcon className="size-[18px]" />
        </a>
      </Container>
    </header>
  );
}

type SectionLinkProps = { id: string; label: string; isOnThisPage: boolean };

function SectionLink({ id, label, isOnThisPage }: SectionLinkProps) {
  const className = "transition-colors hover:text-white";

  return isOnThisPage ? (
    <a href={`#${id}`} className={className}>
      {label}
    </a>
  ) : (
    <Link href={`/#${id}`} className={className}>
      {label}
    </Link>
  );
}
