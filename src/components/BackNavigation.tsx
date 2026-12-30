"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

/**
 * Makes the browser's Back and Forward buttons work across pages that have plain `#section` links.
 *
 * The browser adds a history entry for each of those links, and the Next.js router ignores entries
 * it did not write: going back to one from another page changed the address but not the page.
 *
 * Belongs in the root layout, because it has to outlive the page that Back replaces.
 */
export function BackNavigation() {
  const pathname = usePathname();
  const shownPage = useRef("");

  useEffect(() => {
    shownPage.current = window.location.pathname;
  }, [pathname]);

  useEffect(() => {
    const root = document.documentElement;

    function onPopState(event: PopStateEvent) {
      if (!event.state) {
        // A `#section` link was clicked. Next.js adds its own data to entries saved with `replaceState`.
        window.history.replaceState(null, "", window.location.href);
      } else if (window.location.pathname !== shownPage.current) {
        // Back or Forward to another page: show the right position at once, without the smooth scroll.
        root.style.scrollBehavior = "auto";
        window.setTimeout(() => root.style.removeProperty("scroll-behavior"), 500);
      }
    }

    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  return null;
}
