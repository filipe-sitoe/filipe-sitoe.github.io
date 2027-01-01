"use client";

import { type ReactNode, useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/lib/motion";
import { drawLayers } from "./layer-styles";

const CENTER = 0.5;
const EASED_PER_STEP = 1 / 12;
const STEP_MS = 1000 / 30;
const FIRST_FRAME_MS = 1000 / 60;
const LONGEST_FRAME_MS = 100;
const SNAP_DISTANCE = 0.0005;

function followPointer(stage: HTMLElement) {
  const area = stage.querySelector<HTMLElement>("[data-pointer-area]");
  const portrait = stage.querySelector<HTMLElement>('[data-layer="portrait"]');
  const layers = stage.querySelectorAll<HTMLElement>("[data-layer]");
  if (!area || !portrait) return;

  let position = CENTER;
  let target = CENTER;
  let frame = 0;
  let previousTime = 0;
  let areaLeft = 0;
  let areaWidth = 1;
  let portraitWidth = 0;

  const measure = () => {
    const { left, width } = area.getBoundingClientRect();
    areaLeft = left;
    areaWidth = width;
    portraitWidth = portrait.offsetWidth;
  };

  const ease = (time: number) => {
    const elapsed = previousTime ? Math.min(time - previousTime, LONGEST_FRAME_MS) : FIRST_FRAME_MS;
    previousTime = time;
    position += (target - position) * (1 - (1 - EASED_PER_STEP) ** (elapsed / STEP_MS));
    if (Math.abs(target - position) < SNAP_DISTANCE) position = target;
    drawLayers(layers, position, portraitWidth);

    if (position === target) {
      frame = 0;
      previousTime = 0;
    } else {
      frame = requestAnimationFrame(ease);
    }
  };

  const moveTowards = (destination: number) => {
    target = destination;
    if (!frame && position !== target) frame = requestAnimationFrame(ease);
  };

  const handleMove = ({ pointerType, clientX }: PointerEvent) => {
    if (pointerType !== "mouse" || prefersReducedMotion()) return;
    const isStill = !frame;
    if (isStill) measure();
    moveTowards(Math.min(1, Math.max(0, (clientX - areaLeft) / areaWidth)));
  };

  const handleLeave = () => moveTowards(CENTER);

  stage.addEventListener("pointermove", handleMove);
  stage.addEventListener("pointerleave", handleLeave);
  return () => {
    stage.removeEventListener("pointermove", handleMove);
    stage.removeEventListener("pointerleave", handleLeave);
    cancelAnimationFrame(frame);
  };
}

export function HeroStage({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => (ref.current ? followPointer(ref.current) : undefined), []);

  return (
    <div ref={ref} className="hero relative overflow-hidden" suppressHydrationWarning>
      {children}
    </div>
  );
}
