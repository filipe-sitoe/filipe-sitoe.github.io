"use client";

import { type ComponentProps, type ReactNode, useLayoutEffect, useRef, ViewTransition } from "react";
import Link from "next/link";
import { cn } from "@/lib/cn";
import { revealInstantly } from "@/lib/reveal";

let cardTopWhenOpened: number | undefined;
let isReturning = false;

function topWithoutRevealMovement(card: HTMLElement) {
  const revealed = card.closest("[data-reveal]");
  const movement = revealed ? new DOMMatrix(getComputedStyle(revealed).transform).m42 : 0;
  return card.getBoundingClientRect().top - movement;
}

function scrollBackTo(card: HTMLElement) {
  const { top, height } = card.getBoundingClientRect();
  const centered = (window.innerHeight - height) / 2;
  const previous = cardTopWhenOpened ?? centered;
  const wouldBeOnScreen = previous < window.innerHeight && previous + height > 0;
  window.scrollBy({ top: top - (wouldBeOnScreen ? previous : centered), behavior: "instant" });
}

export function WorkCard({ children }: { children: ReactNode }) {
  return (
    <ViewTransition
      name="more-work"
      share={{ "open-work": "work-card", "close-work": "work-card", "from-header": "none", default: "none" }}
      default="none"
    >
      {children}
    </ViewTransition>
  );
}

export function OpenWorkLink({ className, children }: { className?: string; children: ReactNode }) {
  const ref = useRef<HTMLAnchorElement>(null);

  useLayoutEffect(() => {
    if (!isReturning || !ref.current) return;
    isReturning = false;
    scrollBackTo(ref.current);
    revealInstantly();
  }, []);

  function rememberPosition() {
    if (ref.current) cardTopWhenOpened = topWithoutRevealMovement(ref.current);
  }

  return (
    <Link
      ref={ref}
      href="/projects"
      transitionTypes={["open-work"]}
      onNavigate={rememberPosition}
      className={cn("work-target", className)}
    >
      {children}
    </Link>
  );
}

type CloseWorkLinkProps = Omit<ComponentProps<typeof Link>, "href"> & { fromHeader?: boolean };

export function CloseWorkLink({ fromHeader = false, ...props }: CloseWorkLinkProps) {
  return (
    <Link
      href="/"
      scroll={false}
      transitionTypes={fromHeader ? ["close-work", "from-header"] : ["close-work"]}
      onNavigate={() => {
        isReturning = true;
      }}
      {...props}
    />
  );
}
