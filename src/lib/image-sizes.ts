const SHARPNESS_MARGIN = 1.4;

export function sharpAt(displayedWidth: number) {
  return `${Math.ceil(displayedWidth * SHARPNESS_MARGIN)}px`;
}
