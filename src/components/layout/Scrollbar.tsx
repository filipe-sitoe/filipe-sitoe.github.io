"use client";

import { type PointerEvent, useEffect, useRef } from "react";

const HAS_MOUSE = "(hover: hover) and (pointer: fine)";

function scrollableDistance() {
  const { scrollHeight, clientHeight } = document.documentElement;
  return scrollHeight - clientHeight;
}

function followPage(scrollbar: HTMLElement) {
  const movesWithStylesOnly = CSS.supports("animation-timeline", "scroll()");

  function updateProgress() {
    const distance = scrollableDistance();
    const progress = distance > 0 ? Math.min(window.scrollY / distance, 1) : 0;
    scrollbar.style.setProperty("--scrollbar-progress", progress.toFixed(4));
  }

  function updateLength() {
    const { scrollHeight, clientHeight } = document.documentElement;
    scrollbar.style.setProperty("--scrollbar-ratio", (clientHeight / scrollHeight).toFixed(4));
    scrollbar.toggleAttribute("data-idle", scrollHeight <= clientHeight);
    if (!movesWithStylesOnly) updateProgress();
  }

  const pageSize = new ResizeObserver(updateLength);
  pageSize.observe(document.body);
  window.addEventListener("resize", updateLength, { passive: true });
  if (!movesWithStylesOnly) window.addEventListener("scroll", updateProgress, { passive: true });

  return () => {
    pageSize.disconnect();
    window.removeEventListener("resize", updateLength);
    window.removeEventListener("scroll", updateProgress);
  };
}

export function Scrollbar({ dark = false }: { dark?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const drag = useRef<{ startY: number; startScroll: number; scrollPerPixel: number } | null>(null);

  useEffect(() => {
    const scrollbar = ref.current;
    if (!scrollbar) return;

    const root = document.documentElement;
    const mouse = window.matchMedia(HAS_MOUSE);
    let stopFollowing: (() => void) | undefined;

    const update = () => {
      stopFollowing?.();
      stopFollowing = mouse.matches ? followPage(scrollbar) : undefined;
    };

    root.dataset.scrollbar = "ready";
    update();
    mouse.addEventListener("change", update);

    return () => {
      stopFollowing?.();
      mouse.removeEventListener("change", update);
      delete root.dataset.scrollbarHover;
      delete root.dataset.scrollbarDragging;
    };
  }, []);

  function startDragging(event: PointerEvent<HTMLDivElement>) {
    if (event.button !== 0) return;
    event.preventDefault();
    event.currentTarget.setPointerCapture(event.pointerId);
    const thumbTravel = event.currentTarget.parentElement?.getBoundingClientRect().height ?? 0;
    drag.current = {
      startY: event.clientY,
      startScroll: window.scrollY,
      scrollPerPixel: thumbTravel > 0 ? scrollableDistance() / thumbTravel : 0,
    };
    document.documentElement.dataset.scrollbarDragging = "";
  }

  function dragPage({ clientY }: PointerEvent<HTMLDivElement>) {
    if (!drag.current) return;
    const { startY, startScroll, scrollPerPixel } = drag.current;
    window.scrollTo({ top: startScroll + (clientY - startY) * scrollPerPixel, behavior: "instant" });
  }

  function stopDragging() {
    drag.current = null;
    delete document.documentElement.dataset.scrollbarDragging;
  }

  function highlight() {
    document.documentElement.dataset.scrollbarHover = "";
  }

  function removeHighlight() {
    delete document.documentElement.dataset.scrollbarHover;
  }

  return (
    <div ref={ref} aria-hidden="true" className="scrollbar" data-dark={dark ? "" : undefined}>
      <div className="scrollbar-track">
        <div className="scrollbar-slider">
          <div
            className="scrollbar-thumb"
            onPointerDown={startDragging}
            onPointerMove={dragPage}
            onLostPointerCapture={stopDragging}
            onPointerEnter={highlight}
            onPointerLeave={removeHighlight}
          />
        </div>
      </div>
    </div>
  );
}
