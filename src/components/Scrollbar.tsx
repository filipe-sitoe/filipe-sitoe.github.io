"use client";

import { type PointerEvent, useEffect, useRef } from "react";

const maxScroll = () => {
  const root = document.documentElement;
  return root.scrollHeight - root.clientHeight;
};

/**
 * Page scrollbar, floating over the content between the header and the footer. It replaces the
 * browser's own when there is a mouse (styles in globals.css).
 *
 * Render one in each area of the page that needs its own colour, inside a `relative` parent. They all
 * sit at the same place on the screen, but each is only visible over its own area, so the thumb
 * changes colour exactly where the background does.
 */
export function Scrollbar({ dark = false }: { dark?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const drag = useRef<{ y: number; top: number; scale: number } | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    const element = ref.current;
    if (!element) return;
    // Otherwise the thumb is moved by CSS alone, in step with the page.
    const needsScript = !CSS.supports("animation-timeline", "scroll()");

    function position() {
      const max = maxScroll();
      element?.style.setProperty("--scrollbar-progress", max > 0 ? Math.min(window.scrollY / max, 1).toFixed(4) : "0");
    }

    function measure() {
      element?.style.setProperty("--scrollbar-ratio", (root.clientHeight / root.scrollHeight).toFixed(4));
      element?.toggleAttribute("data-idle", maxScroll() <= 0);
      if (needsScript) position();
    }

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(document.body);
    window.addEventListener("resize", measure, { passive: true });
    if (needsScript) window.addEventListener("scroll", position, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", position);
      delete root.dataset.scrollbarHover;
      delete root.dataset.scrollbarDragging;
    };
  }, []);

  function handlePointerDown(event: PointerEvent<HTMLDivElement>) {
    if (event.button !== 0) return;
    event.preventDefault();
    event.currentTarget.setPointerCapture(event.pointerId);
    // The slider is as tall as the distance the thumb can travel.
    const travel = event.currentTarget.parentElement?.getBoundingClientRect().height ?? 0;
    drag.current = { y: event.clientY, top: window.scrollY, scale: travel > 0 ? maxScroll() / travel : 0 };
    document.documentElement.dataset.scrollbarDragging = "";
  }

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    if (!drag.current) return;
    const { y, top, scale } = drag.current;
    window.scrollTo({ top: top + (event.clientY - y) * scale, behavior: "instant" });
  }

  function handleLostPointerCapture() {
    drag.current = null;
    delete document.documentElement.dataset.scrollbarDragging;
  }

  return (
    <div ref={ref} aria-hidden="true" className="scrollbar" data-dark={dark ? "" : undefined}>
      <div className="scrollbar-track">
        <div className="scrollbar-slider">
          <div
            className="scrollbar-thumb"
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onLostPointerCapture={handleLostPointerCapture}
            // On <html>, so the thumb keeps its hover colour when it crosses into another area.
            onPointerEnter={() => {
              document.documentElement.dataset.scrollbarHover = "";
            }}
            onPointerLeave={() => {
              delete document.documentElement.dataset.scrollbarHover;
            }}
          />
        </div>
      </div>
    </div>
  );
}
