import type { PaletteColorId } from '../../domain/palette/PaletteColorId';
import { paletteStyle } from '../paletteStyle';
import styles from './ColorPicker.module.css';

export function Swatch({ color }: { color: PaletteColorId }): React.JSX.Element {
  return <span className={styles.swatch} style={paletteStyle(color)} />;
}
