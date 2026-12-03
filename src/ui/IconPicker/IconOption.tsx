import { FilledIcon } from '../FilledIcon/FilledIcon';
import type { IconName } from '../icons/IconName';
import { withHaptic } from '../withHaptic';
import type { IconPickerProps } from './IconPickerProps';
import styles from './IconPicker.module.css';

type Props<T extends IconName> = { icon: T; picker: IconPickerProps<T> };

export function IconOption<T extends IconName>({ icon, picker }: Props<T>): React.JSX.Element {
  const select = withHaptic(picker.onSelect, icon);
  const state = { 'aria-label': icon, 'aria-pressed': icon === picker.selected, onClick: select };
  return (
    <button type="button" className={styles.option} {...state}>
      <FilledIcon name={icon} />
    </button>
  );
}
