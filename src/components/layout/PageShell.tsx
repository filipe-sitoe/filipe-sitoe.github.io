import { type ReactNode, ViewTransition } from "react";
import { PageStart } from "@/components/effects/PageStart";
import { Contact } from "@/components/sections/Contact";
import { cn } from "@/lib/cn";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { Scrollbar } from "./Scrollbar";

type PageShellProps = {
  isHome?: boolean;
  dark?: boolean;
  headerCorner?: ReactNode;
  children: ReactNode;
};

export function PageShell({ isHome = false, dark = false, headerCorner, children }: PageShellProps) {
  return (
    <>
      <a
        href="#main"
        className="sr-only rounded-full bg-foreground px-4 py-2 text-sm text-background focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60]"
      >
        Skip to content
      </a>
      <Header isHome={isHome} corner={headerCorner} />
      <ViewTransition exit={{ "open-work": "work-page", "close-work": "work-page", default: "none" }} default="none">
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
      </ViewTransition>
      <Footer />
      <PageStart />
    </>
  );
}
