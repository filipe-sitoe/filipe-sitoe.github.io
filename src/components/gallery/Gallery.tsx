"use client";

import { type KeyboardEvent, type ReactNode, type TouchEvent, useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import type { StaticImageData } from "next/image";
import { ArrowLeftIcon, ArrowRightIcon, CloseIcon } from "@/components/ui/icons";
import { OpenViewerContext } from "./gallery-context";
import { loadInAdvance } from "./load-in-advance";
import { ViewerButton } from "./ViewerButton";
import { ViewerImage } from "./ViewerImage";

const SWIPE_DISTANCE = 50;

export type GalleryItem = {
  image: StaticImageData;
  title: string;
  detail?: string;
};

type GalleryProps = { label: string; items: GalleryItem[]; children: ReactNode };

type View = { index: number; thumbnailUrl?: string };

export function Gallery({ label, items, children }: GalleryProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const swipeStart = useRef<number | null>(null);
  const [view, setView] = useState<View | null>(null);

  useEffect(() => {
    if (!view) return;
    for (const step of [1, items.length - 1]) loadInAdvance(items[(view.index + step) % items.length].image);
  }, [view, items]);

  function open(image: StaticImageData, thumbnailUrl?: string) {
    const index = items.findIndex((item) => item.image.src === image.src);
    flushSync(() => setView({ index, thumbnailUrl }));
    dialogRef.current?.showModal();
    focusDialog();
  }

  function focusDialog() {
    dialogRef.current?.focus({ preventScroll: true });
  }

  function close() {
    dialogRef.current?.close();
  }

  function handleClose() {
    if (!dialogRef.current?.open) setView(null);
  }

  function move(step: 1 | -1) {
    setView((current) => current && { index: (current.index + step + items.length) % items.length });
  }

  function handleKeyDown({ key }: KeyboardEvent) {
    if (key !== "ArrowRight" && key !== "ArrowLeft") return;
    move(key === "ArrowRight" ? 1 : -1);
    focusDialog();
  }

  function handleTouchStart({ touches }: TouchEvent) {
    swipeStart.current = touches.length === 1 ? touches[0].clientX : null;
  }

  function handleTouchEnd({ changedTouches }: TouchEvent) {
    const start = swipeStart.current;
    swipeStart.current = null;
    const isZoomedIn = (window.visualViewport?.scale ?? 1) > 1.01;
    if (start === null || isZoomedIn) return;
    const distance = changedTouches[0].clientX - start;
    if (Math.abs(distance) > SWIPE_DISTANCE) move(distance < 0 ? 1 : -1);
  }

  const item = view && items[view.index];

  return (
    <OpenViewerContext value={open}>
      {children}
      <dialog
        ref={dialogRef}
        aria-label={label}
        tabIndex={-1}
        onClose={handleClose}
        onKeyDown={handleKeyDown}
        className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none flex-col bg-ink text-white outline-none backdrop:bg-ink open:flex motion-safe:open:animate-[fade_0.25s_ease-out]"
      >
        {item && (
          <>
            <div className="flex shrink-0 items-center justify-between gap-6 px-5 pt-4 pb-3 sm:px-8">
              <p className="min-w-0 text-[15px] leading-snug">
                <span className="font-medium">{item.title}</span>{" "}
                {item.detail && <span className="text-white/60">{item.detail}</span>}
              </p>
              <ViewerButton label="Close" onClick={close}>
                <CloseIcon />
              </ViewerButton>
            </div>

            <div
              onClick={({ target, currentTarget }) => {
                if (target === currentTarget) close();
              }}
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
              className="mx-5 grid min-h-0 flex-1 place-items-center [container-type:size] sm:mx-8"
            >
              <ViewerImage key={item.image.src} item={item} thumbnailUrl={view.thumbnailUrl} />
            </div>

            <div className="flex h-20 shrink-0 items-center justify-center gap-5">
              {items.length > 1 && (
                <>
                  <ViewerButton label="Previous image" onClick={() => move(-1)}>
                    <ArrowLeftIcon />
                  </ViewerButton>
                  <p aria-live="polite" className="min-w-14 text-center text-sm text-white/60 tabular-nums">
                    {view.index + 1} / {items.length}
                  </p>
                  <ViewerButton label="Next image" onClick={() => move(1)}>
                    <ArrowRightIcon />
                  </ViewerButton>
                </>
              )}
            </div>
          </>
        )}
      </dialog>
    </OpenViewerContext>
  );
}
