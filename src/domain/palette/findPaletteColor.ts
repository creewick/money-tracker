import { PALETTE } from './PALETTE';
import type { PaletteColor } from './PaletteColor';
import type { PaletteColorId } from './PaletteColorId';

export function findPaletteColor(id: PaletteColorId): PaletteColor {
  return PALETTE.find((color) => color.id === id) ?? PALETTE[0];
}
