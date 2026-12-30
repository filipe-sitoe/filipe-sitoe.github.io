"use client";

import type { KeyboardEvent, ReactNode, TouchEvent } from "react";
import { createContext, useContext, useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import Image, { type StaticImageData } from "next/image";
import { ArrowLeftIcon, ArrowRightIcon, CloseIcon } from "@/components/ui/icons";
import { cn } from "@/lib/cn";

export type GalleryItem = {
  image: StaticImageData;
  title: string;
  detail?: string;
};

const OpenContext = createContext<(image: StaticImageData) => void>(() => {});

const control =
  "inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-white/20 text-white/85 transition-colors hover:border-white hover:text-white [&_svg]:size-[18px]";

/** Finger travel, in px, that counts as a swipe. */
const SWIPE = 50;

/**
 * Full-screen viewer for a set of images. Lay out the thumbnails freely inside it with
 * <GalleryImage>; each one opens the viewer at that image. The viewer can also show images
 * without a thumbnail (e.g. the slides after a cover).
 */
export function Gallery({ label, items, children }: { label: string; items: GalleryItem[]; children: ReactNode }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const touchStart = useRef<number | null>(null);
  const [index, setIndex] = useState<number | null>(null);
  const item = index === null ? null : items[index];

  // Loads the previous and next images in advance.
  useEffect(() => {
    if (index === null) return;
    for (const step of [1, items.length - 1]) {
      new window.Image().src = items[(index + step) % items.length].image.src;
    }
  }, [index, items]);

  function open(image: StaticImageData) {
    flushSync(() => setIndex(items.findIndex((entry) => entry.image.src === image.src)));
    dialogRef.current?.showModal();
    focusDialog();
  }

  /** Focus on the viewer itself, so no button shows a focus outline until Tab is used. */
  function focusDialog() {
    dialogRef.current?.focus({ preventScroll: true });
  }

  function handleClose() {
    // The browser can send this event late, when another image is already open.
    if (!dialogRef.current?.open) setIndex(null);
  }

  function move(step: 1 | -1) {
    setIndex((current) => (current === null ? null : (current + step + items.length) % items.length));
  }

  function handleKeyDown(event: KeyboardEvent) {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    move(event.key === "ArrowRight" ? 1 : -1);
    focusDialog();
  }

  function handleTouchStart(event: TouchEvent) {
    touchStart.current = event.touches.length === 1 ? event.touches[0].clientX : null;
  }

  function handleTouchEnd(event: TouchEvent) {
    const start = touchStart.current;
    touchStart.current = null;
    // While zoomed in, a drag pans the image instead.
    if (start === null || (window.visualViewport?.scale ?? 1) > 1.01) return;
    const distance = event.changedTouches[0].clientX - start;
    if (Math.abs(distance) > SWIPE) move(distance < 0 ? 1 : -1);
  }

  return (
    <OpenContext value={open}>
      {children}
      <dialog
        ref={dialogRef}
        aria-label={label}
        tabIndex={-1}
        onClose={handleClose}
        onKeyDown={handleKeyDown}
        className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none flex-col bg-ink text-white outline-none backdrop:bg-ink open:flex motion-safe:open:animate-[fade_0.25s_ease-out]"
      >
        {item && index !== null && (
          <>
            <div className="flex shrink-0 items-center justify-between gap-6 px-5 pt-4 pb-3 sm:px-8">
              <p className="min-w-0 text-[15px] leading-snug">
                <span className="font-medium">{item.title}</span>{" "}
                {item.detail && <span className="text-white/60">{item.detail}</span>}
              </p>
              <button type="button" onClick={() => dialogRef.current?.close()} aria-label="Close" className={control}>
                <CloseIcon />
              </button>
            </div>

            {/* A size container, so the image can be fitted to it before it has loaded. */}
            <div
              onClick={(event) => {
                if (event.target === event.currentTarget) dialogRef.current?.close();
              }}
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
              className="mx-5 grid min-h-0 flex-1 place-items-center [container-type:size] sm:mx-8"
            >
              <Image
                key={item.image.src}
                src={item.image}
                alt={item.detail ? `${item.title}, ${item.detail}` : item.title}
                loading="eager"
                placeholder={item.image.blurDataURL ? "blur" : "empty"}
                style={{
                  width: `min(100cqw, ${item.image.width / item.image.height} * 100cqh, ${item.image.width}px)`,
                }}
                className="h-auto"
              />
            </div>

            <div className="flex h-20 shrink-0 items-center justify-center gap-5">
              {items.length > 1 && (
                <>
                  <button type="button" onClick={() => move(-1)} aria-label="Previous image" className={control}>
                    <ArrowLeftIcon />
                  </button>
                  <p aria-live="polite" className="min-w-14 text-center text-sm text-white/60 tabular-nums">
                    {index + 1} / {items.length}
                  </p>
                  <button type="button" onClick={() => move(1)} aria-label="Next image" className={control}>
                    <ArrowRightIcon />
                  </button>
                </>
              )}
            </div>
          </>
        )}
      </dialog>
    </OpenContext>
  );
}

/** Thumbnail that opens the surrounding <Gallery> at this image. */
export function GalleryImage({ image, alt, className }: { image: StaticImageData; alt: string; className?: string }) {
  const open = useContext(OpenContext);

  return (
    <button
      type="button"
      aria-haspopup="dialog"
      onClick={() => open(image)}
      className={cn("group block w-full cursor-zoom-in overflow-hidden", className)}
    >
      <Image
        src={image}
        alt={alt}
        placeholder="blur"
        className="h-auto w-full transition-transform duration-700 ease-out group-hover:scale-[1.03]"
      />
    </button>
  );
}
