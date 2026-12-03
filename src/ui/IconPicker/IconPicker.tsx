import type { Account } from '../../domain/accounts/Account';
import { ACCOUNT_ICONS } from '../../domain/accounts/ACCOUNT_ICONS';
import type { AccountIcon } from '../../domain/accounts/AccountIcon';
import { paletteStyle } from '../paletteStyle';
import { IconOption } from './IconOption';
import styles from './IconPicker.module.css';

type Props = { account: Pick<Account, 'icon' | 'color'>; onSelect: (icon: AccountIcon) => void };

export function IconPicker({ account, onSelect }: Props): React.JSX.Element {
  return (
    <div className={styles.grid} style={paletteStyle(account.color)}>
      {ACCOUNT_ICONS.map((icon) => (
        <IconOption key={icon} icon={icon} selected={icon === account.icon} onSelect={onSelect} />
      ))}
    </div>
  );
}
