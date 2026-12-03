import type { CSSProperties } from 'react';
import { findPaletteColor } from '../domain/palette/findPaletteColor';
import type { PaletteColorId } from '../domain/palette/PaletteColorId';

export function paletteStyle(id: PaletteColorId): CSSProperties {
  const color = findPaletteColor(id);
  return { '--h': color.hue, '--k': color.chroma, '--cl': color.lightness };
}
