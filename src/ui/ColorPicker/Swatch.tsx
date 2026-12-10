import type { PaletteColorId } from '../../domain/palette/PaletteColorId';
import { paletteStyle } from '../paletteStyle';
import styles from './ColorPicker.module.css';

type Props = { color: PaletteColorId; selected: boolean };

export function Swatch({ color, selected }: Props): React.JSX.Element {
  return <span className={styles.swatch} style={paletteStyle(color)} data-selected={selected} />;
}
