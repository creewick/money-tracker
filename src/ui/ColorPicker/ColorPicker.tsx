import { PALETTE } from '../../domain/palette/PALETTE';
import type { PaletteColorId } from '../../domain/palette/PaletteColorId';
import { Swatch } from './Swatch';
import styles from './ColorPicker.module.css';

type Props = { selected: PaletteColorId; onSelect: (color: PaletteColorId) => void };

export function ColorPicker({ selected, onSelect }: Props): React.JSX.Element {
  return (
    <div className={styles.grid}>
      {PALETTE.map((color) => (
        <Swatch key={color.id} color={color} selected={color.id === selected} onSelect={onSelect} />
      ))}
    </div>
  );
}
