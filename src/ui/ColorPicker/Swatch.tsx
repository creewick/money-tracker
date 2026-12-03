import type { PaletteColor } from '../../domain/palette/PaletteColor';
import type { PaletteColorId } from '../../domain/palette/PaletteColorId';
import { paletteStyle } from '../paletteStyle';
import { withHaptic } from '../withHaptic';
import styles from './ColorPicker.module.css';

type Props = { color: PaletteColor; selected: boolean; onSelect: (color: PaletteColorId) => void };

export function Swatch({ color, selected, onSelect }: Props): React.JSX.Element {
  const state = { 'aria-label': color.name, 'aria-pressed': selected };
  const look = paletteStyle(color.id);
  const select = withHaptic(onSelect, color.id);
  return (
    <button type="button" className={styles.swatch} style={look} {...state} onClick={select} />
  );
}
