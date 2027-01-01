"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowLeftIcon } from "@/components/ui/icons";
import { prefersReducedMotion } from "@/lib/motion";
import { backToHomeId } from "./BackToHome";
import { CloseWorkLink } from "./WorkTransition";

const FLIGHT_MS = 500;
const AT_PAGE_LINK = 0;
const IN_HEADER = 1;

const easeInOut = (progress: number) => (progress < 0.5 ? 4 * progress ** 3 : 1 - (2 - 2 * progress) ** 3 / 2);

const centerOf = ({ x, y, width, height }: DOMRect) => ({ x: x + width / 2, y: y + height / 2 });

function flightTransform(pageArrow: Element, headerLink: Element, arrow: HTMLElement, progress: number) {
  const from = pageArrow.getBoundingClientRect();
  const to = headerLink.getBoundingClientRect();
  const remaining = 1 - easeInOut(progress);
  const justBelowHeader = to.height / 2 + from.height / 2;
  const x = (centerOf(from).x - centerOf(to).x) * remaining;
  const y = Math.max(centerOf(from).y - centerOf(to).y, justBelowHeader) * remaining;
  const scale = 1 - (1 - from.width / arrow.offsetWidth) * remaining;
  return `translate(${x}px, ${y}px) scale(${scale})`;
}

function useHasHeaderReachedLink() {
  const [hasReached, setHasReached] = useState<boolean>();

  useEffect(() => {
    const link = document.getElementById(backToHomeId);
    const header = document.querySelector("header");
    if (!link || !header) return;
    const headerHeight = header.offsetHeight;
    const observer = new IntersectionObserver(
      (entries) => setHasReached(entries[entries.length - 1].boundingClientRect.top < headerHeight),
      { rootMargin: `-${headerHeight}px 0px 0px`, threshold: 1 },
    );
    observer.observe(link);
    return () => observer.disconnect();
  }, []);

  return hasReached;
}

export function HeaderBackToHome() {
  const hasReachedLink = useHasHeaderReachedLink();
  const linkRef = useRef<HTMLAnchorElement>(null);
  const arrowRef = useRef<HTMLSpanElement>(null);
  const position = useRef<number>(undefined);

  useEffect(() => {
    const headerLink = linkRef.current;
    const arrow = arrowRef.current;
    const pageArrow = document.querySelector<SVGElement>(`#${backToHomeId} svg`);
    if (hasReachedLink === undefined || !headerLink || !arrow || !pageArrow) return;

    const destination = hasReachedLink ? IN_HEADER : AT_PAGE_LINK;
    if (position.current === undefined || prefersReducedMotion()) position.current = destination;

    let frame = 0;
    let previousTime = performance.now();

    const fly = (time: number) => {
      const step = Math.max(0, time - previousTime) / FLIGHT_MS;
      previousTime = time;
      const previous = position.current ?? destination;
      const current =
        destination === IN_HEADER ? Math.min(IN_HEADER, previous + step) : Math.max(AT_PAGE_LINK, previous - step);
      position.current = current;

      const hasLeftPageLink = current > AT_PAGE_LINK;
      const isFlying = hasLeftPageLink && current < IN_HEADER;
      headerLink.style.visibility = hasLeftPageLink ? "visible" : "hidden";
      pageArrow.style.visibility = hasLeftPageLink ? "hidden" : "";
      arrow.style.transform = isFlying ? flightTransform(pageArrow, headerLink, arrow, current) : "";

      if (current !== destination) frame = requestAnimationFrame(fly);
    };

    fly(previousTime);
    return () => cancelAnimationFrame(frame);
  }, [hasReachedLink]);

  return (
    <>
      <CloseWorkLink
        ref={linkRef}
        fromHeader
        aria-label="Back to home"
        title="Back to home"
        className="group invisible absolute inset-y-0 left-2 grid w-9 place-items-center text-white/75 transition-colors hover:text-white sm:left-5 sm:w-11"
      >
        <span ref={arrowRef}>
          <ArrowLeftIcon className="size-5 transition-transform duration-300 group-hover:-translate-x-0.5" />
        </span>
      </CloseWorkLink>
      <div
        aria-hidden="true"
        className="work-screen pointer-events-none fixed inset-x-0 top-[calc(4rem-1px)] bottom-0"
      />
    </>
  );
}
