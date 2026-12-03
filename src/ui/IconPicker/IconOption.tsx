import type { PaletteColorId } from '../../domain/palette/PaletteColorId';
import { FilledIcon } from '../FilledIcon/FilledIcon';
import type { IconName } from '../icons/IconName';
import { paletteStyle } from '../paletteStyle';
import styles from './IconPicker.module.css';

type Props = { icon: IconName; color: PaletteColorId; selected: boolean };

export function IconOption({ icon, color, selected }: Props): React.JSX.Element {
  return (
    <span className={styles.option} style={paletteStyle(color)} data-selected={selected}>
      <FilledIcon name={icon} />
    </span>
  );
}
