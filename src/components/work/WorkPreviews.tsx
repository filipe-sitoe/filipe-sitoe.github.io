"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import type { WorkPreview } from "@/content/more-projects";
import { cn } from "@/lib/cn";
import { sharpAt } from "@/lib/image-sizes";
import { prefersReducedMotion } from "@/lib/motion";

const CHANGE_MS = 2000;
const FRAME_PROPORTION = 1.92;

type Frame = { current: number; previous?: number; next?: number };

const firstFrames: Frame[] = [{ current: 0 }, { current: 1 }];

const pickFrom = (options: number[]) => options[Math.floor(Math.random() * options.length)];

function prepareNext(frames: Frame[], turn: number, previewCount: number, justRemoved?: number) {
  const unavailable = [justRemoved, ...frames.map(({ current }) => current)];
  const next = pickFrom([...Array(previewCount).keys()].filter((preview) => !unavailable.includes(preview)));
  return frames.map((frame, index) => (index === turn ? { ...frame, next } : frame));
}

function showNext(frames: Frame[], previewCount: number) {
  const turn = frames.findIndex(({ next }) => next !== undefined);
  const { current: previous, next: current = previous } = frames[turn];
  const shown = frames.map((frame, index) => (index === turn ? { current, previous } : frame));
  return prepareNext(shown, (turn + 1) % frames.length, previewCount, previous);
}

export function WorkPreviews({ previews }: { previews: WorkPreview[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const [frames, setFrames] = useState(firstFrames);
  const previewCount = previews.length;

  useEffect(() => {
    const strip = ref.current;
    if (!strip || prefersReducedMotion()) return;

    let timer: number | undefined;

    const change = () => {
      const images = Array.from(strip.querySelectorAll("img"));
      if (images.every(({ complete }) => complete)) setFrames((current) => showNext(current, previewCount));
    };

    const visibility = new IntersectionObserver((entries) => {
      window.clearInterval(timer);
      if (!entries[entries.length - 1].isIntersecting) return;
      setFrames((current) =>
        current === firstFrames ? prepareNext(current, pickFrom([...current.keys()]), previewCount) : current,
      );
      timer = window.setInterval(change, CHANGE_MS);
    });
    visibility.observe(strip);

    return () => {
      visibility.disconnect();
      window.clearInterval(timer);
    };
  }, [previewCount]);

  return (
    <div ref={ref} aria-hidden="true" className="grid grid-cols-2 gap-3 sm:gap-6">
      {frames.map((frame, index) => (
        <div key={index} className="relative aspect-[1.92] overflow-hidden rounded-xl">
          {previews.map(
            (preview, position) =>
              [frame.previous, frame.current, frame.next].includes(position) && (
                <Preview
                  key={preview.image.src}
                  preview={preview}
                  isEntering={position === frame.current && frame.previous !== undefined}
                  isShown={position === frame.current}
                  isLeaving={position === frame.previous}
                  isUncovered={previews[frame.current].cutout}
                />
              ),
          )}
        </div>
      ))}
    </div>
  );
}

type PreviewProps = {
  preview: WorkPreview;
  isShown: boolean;
  isEntering: boolean;
  isLeaving: boolean;
  isUncovered?: boolean;
};

function Preview({ preview: { image, cutout }, isShown, isEntering, isLeaving, isUncovered }: PreviewProps) {
  return (
    <Image
      src={image}
      alt=""
      fill
      sizes={previewSizes(image.width / image.height)}
      placeholder={cutout ? "empty" : "blur"}
      className={cn(
        cutout ? "object-contain" : "object-cover object-top",
        isShown && "z-2",
        isEntering && "animate-[fade_1s_ease-out]",
        isLeaving && "z-1",
        isLeaving && isUncovered && "animate-[fade_1s_ease-in_reverse_forwards]",
        !isShown && !isLeaving && "opacity-0",
      )}
    />
  );
}

function previewSizes(proportion: number) {
  const overflow = Math.max(1, proportion / FRAME_PROPORTION);
  return [
    `(min-width: 1024px) ${sharpAt(508 * overflow)}`,
    `(min-width: 640px) calc((50vw - 4.25rem) * ${overflow.toFixed(2)})`,
    `calc((50vw - 2.375rem) * ${overflow.toFixed(2)})`,
  ].join(", ");
}
