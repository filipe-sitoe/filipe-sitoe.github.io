const CENTER = 0.5;
const PORTRAIT_TRAVEL = 0.078;
const SPLIT_TRAVEL = 0.62;
const BACKGROUND_DEPTH = 0.5;

type Motion = { designerOpacity: string; coderOpacity: string; shift: number; split: number };

const moveBy = (pixels: number) => `translateX(${pixels.toFixed(2)}px)`;

const stylesByLayer = {
  portrait: ({ shift }: Motion) => ({ transform: moveBy(shift) }),
  strokes: ({ designerOpacity, shift }: Motion) => ({
    opacity: designerOpacity,
    transform: moveBy(-shift * BACKGROUND_DEPTH),
  }),
  code: ({ coderOpacity, shift }: Motion) => ({ opacity: coderOpacity, transform: moveBy(shift * BACKGROUND_DEPTH) }),
  designerText: ({ designerOpacity }: Motion) => ({ opacity: designerOpacity }),
  coderText: ({ coderOpacity }: Motion) => ({ opacity: coderOpacity }),
  designerHalf: ({ split }: Motion) => ({ clipPath: `inset(0 ${(100 - split).toFixed(3)}% 0 0)` }),
  coderHalf: ({ split }: Motion) => ({ clipPath: `inset(0 0 0 calc(${split.toFixed(3)}% - 2px))` }),
};

export type HeroLayer = keyof typeof stylesByLayer;

export function drawLayers(layers: Iterable<HTMLElement>, pointer: number, portraitWidth: number) {
  const offset = CENTER - pointer;
  const motion: Motion = {
    designerOpacity: Math.min(1, 2 - 2 * pointer).toFixed(4),
    coderOpacity: Math.min(1, 2 * pointer).toFixed(4),
    shift: offset * PORTRAIT_TRAVEL * portraitWidth,
    split: (CENTER + offset * SPLIT_TRAVEL) * 100,
  };
  for (const { dataset, style } of layers) Object.assign(style, stylesByLayer[dataset.layer as HeroLayer](motion));
}
