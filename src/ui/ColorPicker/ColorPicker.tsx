import type { PaletteColorId } from '../../domain/palette/PaletteColorId';
import { CategoryGrid } from '../CategoryGrid/CategoryGrid';
import { colorName } from './colorName';
import { COLOR_IDS, colorOf } from './colorOf';
import { pickColor } from './pickColor';
import { Swatch } from './Swatch';

type Props = { selected: PaletteColorId; onSelect: (color: PaletteColorId) => void };

export function ColorPicker({ selected, onSelect }: Props): React.JSX.Element {
  const grid = { items: COLOR_IDS, selected, render: renderSwatch, label: nameOf };
  return <CategoryGrid {...grid} onSelect={pickColor(onSelect)} />;
}

function nameOf(id: string): string {
  const color = colorOf(id);
  return color === undefined ? id : colorName(color);
}

function renderSwatch(id: string, selected: boolean): React.JSX.Element | null {
  const color = colorOf(id);
  return color === undefined ? null : <Swatch color={color} selected={selected} />;
}
