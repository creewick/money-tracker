import { findPaletteColor } from '../domain/palette/findPaletteColor';
import type { PaletteColorId } from '../domain/palette/PaletteColorId';

const CHIP_CHROMA = 0.2;

export function paletteCss(id: PaletteColorId): string {
  const { lightness, chroma, hue } = findPaletteColor(id);
  return `oklch(${String(lightness)} ${String(CHIP_CHROMA * chroma)} ${String(hue)})`;
}
