import type { PaletteColorId } from '../../domain/palette/PaletteColorId';
import { FilledIcon } from '../FilledIcon/FilledIcon';
import type { IconName } from '../icons/IconName';
import { paletteStyle } from '../paletteStyle';
import styles from './IconChip.module.css';

type Props = { color: PaletteColorId; icon: IconName };

export function IconChip({ color, icon }: Props): React.JSX.Element {
  return (
    <span className={styles.chip} style={paletteStyle(color)}>
      <FilledIcon name={icon} />
    </span>
  );
}
