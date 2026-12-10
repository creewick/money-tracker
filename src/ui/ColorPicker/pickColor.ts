import type { PaletteColorId } from '../../domain/palette/PaletteColorId';
import { colorOf } from './colorOf';

export function pickColor(onSelect: (color: PaletteColorId) => void): (id: string) => void {
  return (id) => {
    const color = colorOf(id);
    if (color !== undefined) onSelect(color);
  };
}
