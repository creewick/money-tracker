import { rootFontSize } from './rootFontSize';

const HEAD_FONT_RATIO = 0.8824;

export function headFont(): string {
  const size = rootFontSize() * HEAD_FONT_RATIO;
  return `600 ${String(size)}px -apple-system, system-ui, sans-serif`;
}
