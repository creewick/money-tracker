import type { AccountIcon } from '../../domain/accounts/AccountIcon';
import { FilledIcon } from '../FilledIcon/FilledIcon';
import { ACCOUNT_ICON_PATHS } from '../icons/ACCOUNT_ICON_PATHS';
import { withHaptic } from '../withHaptic';
import styles from './IconPicker.module.css';

type Props = { icon: AccountIcon; selected: boolean; onSelect: (icon: AccountIcon) => void };

export function IconOption({ icon, selected, onSelect }: Props): React.JSX.Element {
  const state = { 'aria-label': icon, 'aria-pressed': selected };
  return (
    <button type="button" className={styles.option} {...state} onClick={withHaptic(onSelect, icon)}>
      <FilledIcon paths={ACCOUNT_ICON_PATHS[icon]} />
    </button>
  );
}
