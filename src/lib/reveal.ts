import type { CSSProperties } from "react";

export function reveal(delayMs = 0) {
  return {
    "data-reveal": "",
    style: delayMs > 0 ? ({ "--reveal-delay": `${delayMs}ms` } as CSSProperties) : undefined,
    suppressHydrationWarning: true,
  };
}

export function revealInstantly() {
  const reached = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]")).filter(
    (element) => element.getBoundingClientRect().top < window.innerHeight,
  );
  for (const element of reached) element.dataset.revealed = "instantly";
}
