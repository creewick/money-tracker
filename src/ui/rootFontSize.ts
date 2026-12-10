const DEFAULT_ROOT_FONT_SIZE = 17;

export function rootFontSize(): number {
  const size = Number.parseFloat(getComputedStyle(document.documentElement).fontSize);
  return Number.isFinite(size) ? size : DEFAULT_ROOT_FONT_SIZE;
}
