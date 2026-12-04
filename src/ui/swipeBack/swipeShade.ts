export function swipeShade(offset: number, width: number): number {
  if (width <= 0) return 1;
  return 1 - Math.min(1, Math.max(0, offset / width));
}
