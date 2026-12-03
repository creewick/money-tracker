import { PALETTE } from '../../domain/palette/PALETTE';
import type { PaletteColorId } from '../../domain/palette/PaletteColorId';
import { Wheel } from '../Wheel/Wheel';
import { colorName } from './colorName';
import { Swatch } from './Swatch';

const COLOR_IDS: readonly PaletteColorId[] = PALETTE.map((color) => color.id);
const WHEEL = { items: COLOR_IDS, label: colorName, render: renderSwatch };

type Props = { selected: PaletteColorId; onSelect: (color: PaletteColorId) => void };

export function ColorPicker({ selected, onSelect }: Props): React.JSX.Element {
  return <Wheel {...WHEEL} selected={selected} onSelect={onSelect} />;
}

function renderSwatch(id: PaletteColorId): React.JSX.Element {
  return <Swatch color={id} />;
}
