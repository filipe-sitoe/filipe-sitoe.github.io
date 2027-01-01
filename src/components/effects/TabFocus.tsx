"use client";

import { useEffect } from "react";

export function TabFocus() {
  useEffect(() => {
    const root = document.documentElement;

    function showOutlines({ key, altKey, ctrlKey, metaKey }: KeyboardEvent) {
      if (key === "Tab" && !altKey && !ctrlKey && !metaKey) root.dataset.tabbing = "";
    }

    function hideOutlines() {
      delete root.dataset.tabbing;
    }

    window.addEventListener("keydown", showOutlines, true);
    window.addEventListener("pointerdown", hideOutlines, true);
    window.addEventListener("blur", hideOutlines);
    return () => {
      window.removeEventListener("keydown", showOutlines, true);
      window.removeEventListener("pointerdown", hideOutlines, true);
      window.removeEventListener("blur", hideOutlines);
    };
  }, []);

  return null;
}
