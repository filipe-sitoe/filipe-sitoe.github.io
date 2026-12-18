import { site } from "@/content/site";
import { Container } from "./Container";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative -mt-px border-t border-white/10 bg-ink text-white/45">
      <Container className="flex h-[var(--footer-h)] flex-col items-center justify-center gap-1 text-sm sm:flex-row sm:justify-between">
        <p>
          © {year} {site.name}
        </p>
        <p>{site.location}</p>
      </Container>
    </footer>
  );
}
