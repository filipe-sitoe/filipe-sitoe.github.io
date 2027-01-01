"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

const SCROLL_RESTORE_MS = 500;

function adoptSectionLinkEntry() {
  window.history.replaceState(null, "", window.location.href);
}

function restoreScrollWithoutAnimation() {
  const { style } = document.documentElement;
  style.scrollBehavior = "auto";
  window.setTimeout(() => style.removeProperty("scroll-behavior"), SCROLL_RESTORE_MS);
}

export function BackNavigation() {
  const pathname = usePathname();
  const shownPath = useRef("");

  useEffect(() => {
    shownPath.current = window.location.pathname;
  }, [pathname]);

  useEffect(() => {
    function handlePopState({ state }: PopStateEvent) {
      if (!state) adoptSectionLinkEntry();
      else if (window.location.pathname !== shownPath.current) restoreScrollWithoutAnimation();
    }

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  return null;
}
