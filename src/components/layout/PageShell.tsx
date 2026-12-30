import type { ReactNode } from "react";
import { Scrollbar } from "@/components/Scrollbar";
import { ScrollReveal } from "@/components/ScrollReveal";
import { Contact } from "@/components/sections/Contact";
import { cn } from "@/lib/cn";
import { Footer } from "./Footer";
import { Header } from "./Header";

type PageShellProps = {
  isHome?: boolean;
  /** Black background for the whole page, with a white scrollbar over it. */
  dark?: boolean;
  children: ReactNode;
};

/** What every page shares: header, Contact section and footer around the page's own sections. */
export function PageShell({ isHome = false, dark = false, children }: PageShellProps) {
  return (
    <>
      <a
        href="#main"
        className="sr-only rounded-full bg-foreground px-4 py-2 text-sm text-background focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60]"
      >
        Skip to content
      </a>
      <Header isHome={isHome} />
      <main id="main" className={cn(dark && "bg-ink text-white")}>
        <div className="relative">
          {children}
          <Scrollbar dark={dark} />
        </div>
        <div className="relative">
          <Contact />
          <Scrollbar dark />
        </div>
      </main>
      <Footer />
      <ScrollReveal />
    </>
  );
}
