import type { PaletteColorId } from '../../domain/palette/PaletteColorId';
import { FilledIcon } from '../FilledIcon/FilledIcon';
import type { IconName } from '../icons/IconName';
import { paletteStyle } from '../paletteStyle';
import styles from './IconChip.module.css';

type Props = { color: PaletteColorId; icon: IconName; solid?: boolean };

export function IconChip({ color, icon, solid = false }: Props): React.JSX.Element {
  return (
    <span className={styles.chip} style={paletteStyle(color)} data-solid={solid}>
      <FilledIcon name={icon} />
    </span>
  );
}
