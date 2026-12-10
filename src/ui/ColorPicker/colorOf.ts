import { PALETTE } from '../../domain/palette/PALETTE';
import type { PaletteColorId } from '../../domain/palette/PaletteColorId';

export const COLOR_IDS: readonly PaletteColorId[] = PALETTE.map((color) => color.id);

export function colorOf(id: string): PaletteColorId | undefined {
  return COLOR_IDS.find((color) => color === id);
}
