import { findPaletteColor } from '../../domain/palette/findPaletteColor';
import type { PaletteColorId } from '../../domain/palette/PaletteColorId';

export function colorName(id: PaletteColorId): string {
  return findPaletteColor(id).name;
}
