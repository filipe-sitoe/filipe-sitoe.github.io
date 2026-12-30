import Link from "next/link";
import { LinkedInIcon } from "@/components/ui/icons";
import { site } from "@/content/site";
import { Container } from "./Container";
import { HomeLink } from "./HomeLink";

const navigation = [
  { id: "work", label: "Work" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
];

const linkClass = "transition-colors hover:text-white";

export function Header({ isHome }: { isHome: boolean }) {
  return (
    <header className="sticky top-0 z-50 bg-ink text-white">
      <Container className="relative flex h-16 items-center justify-center gap-7 sm:gap-10">
        {!isHome && <HomeLink />}
        <nav aria-label="Main">
          <ul className="flex items-center gap-7 text-[15px] text-white/75 sm:gap-10">
            {navigation.map(({ id, label }) => (
              <li key={id}>
                {/* Every page has the Contact section (see PageShell.tsx); the others are on the homepage.
                    Plain anchors within the page: <Link> does not scroll to the same section twice in a row. */}
                {isHome || id === "contact" ? (
                  <a href={`#${id}`} className={linkClass}>
                    {label}
                  </a>
                ) : (
                  <Link href={`/#${id}`} className={linkClass}>
                    {label}
                  </Link>
                )}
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
