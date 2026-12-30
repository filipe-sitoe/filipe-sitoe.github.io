"use client";

import { useEffect } from "react";

/**
 * Sets <html data-tabbing> while the visitor moves around with the Tab key. Only then is the focused
 * link or button outlined (see globals.css). `:focus-visible` alone also outlines a clicked button,
 * e.g. on coming back to the window or after pressing another key.
 */
export function TabFocus() {
  useEffect(() => {
    const root = document.documentElement;

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Tab" && !event.altKey && !event.ctrlKey && !event.metaKey) root.dataset.tabbing = "";
    }

    function stop() {
      delete root.dataset.tabbing;
    }

    window.addEventListener("keydown", onKeyDown, true);
    window.addEventListener("pointerdown", stop, true);
    window.addEventListener("blur", stop);
    return () => {
      window.removeEventListener("keydown", onKeyDown, true);
      window.removeEventListener("pointerdown", stop, true);
      window.removeEventListener("blur", stop);
    };
  }, []);

  return null;
}
