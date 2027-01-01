"use client";

import { useLayoutEffect, useRef } from "react";

const LIGHT_SIZE = 72;
const LAP_MS = 8000;

function lapAround(width: number, height: number): Keyframe[] {
  const radius = height / 2;
  const side = width - height;
  const arc = Math.PI * radius;
  const lap = 2 * (side + arc);

  const point = (distance: number, x: number, angle: number) => ({
    offset: distance / lap,
    transform: `translate(${x + LIGHT_SIZE / 2}px, ${radius + LIGHT_SIZE / 2}px) rotate(${angle}deg) translateY(${-radius}px)`,
  });

  return [
    point(0, radius, 0),
    point(side, width - radius, 0),
    point(side + arc, width - radius, 180),
    point(2 * side + arc, radius, 180),
    point(lap, radius, 360),
  ];
}

export function Orbit({ startMs = 0 }: { startMs?: number }) {
  const trackRef = useRef<HTMLSpanElement>(null);
  const lightRef = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const track = trackRef.current;
    const light = lightRef.current;
    if (!track || !light) return;

    const path = new KeyframeEffect(light, null, { duration: LAP_MS, iterations: Infinity });
    const lap = new Animation(path);
    lap.currentTime = startMs;

    const resizing = new ResizeObserver((entries) => {
      const { inlineSize, blockSize } = entries[entries.length - 1].borderBoxSize[0];
      if (blockSize > 0) path.setKeyframes(lapAround(inlineSize, blockSize));
    });
    const visibility = new IntersectionObserver((entries) => {
      if (entries[entries.length - 1].isIntersecting) lap.play();
      else lap.pause();
    });
    resizing.observe(track, { box: "border-box" });
    visibility.observe(track);

    return () => {
      resizing.disconnect();
      visibility.disconnect();
      lap.cancel();
    };
  }, [startMs]);

  return (
    <span ref={trackRef} aria-hidden="true" className="orbit transition-opacity group-hover:opacity-0">
      <span ref={lightRef} className="orbit-light" />
    </span>
  );
}
