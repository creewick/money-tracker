import type { Account } from '../../domain/accounts/Account';
import { ACCOUNT_ICON_PATHS } from '../icons/ACCOUNT_ICON_PATHS';
import { FilledIcon } from '../FilledIcon/FilledIcon';
import { paletteStyle } from '../paletteStyle';
import styles from './AccountChip.module.css';

type AccountChipProps = { account: Pick<Account, 'color' | 'icon'> };

export function AccountChip({ account }: AccountChipProps): React.JSX.Element {
  return (
    <span className={styles.chip} style={paletteStyle(account.color)}>
      <FilledIcon paths={ACCOUNT_ICON_PATHS[account.icon]} />
    </span>
  );
}
