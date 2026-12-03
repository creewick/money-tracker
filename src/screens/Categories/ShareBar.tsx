import type { PaletteColorId } from '../../domain/palette/PaletteColorId';
import { paletteCss } from '../../ui/paletteCss';
import styles from './Categories.module.css';

const PERCENT = 100;

export function ShareBar({
  color,
  fill,
}: {
  color: PaletteColorId;
  fill: number;
}): React.JSX.Element {
  const bar = { width: `${String(fill * PERCENT)}%`, background: paletteCss(color) };
  return <span className={styles.track}>{<i className={styles.bar} style={bar} />}</span>;
}
