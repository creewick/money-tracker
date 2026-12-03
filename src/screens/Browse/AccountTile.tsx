import type { Account } from '../../domain/accounts/Account';
import { IconChip } from '../../ui/IconChip/IconChip';
import { accountBalanceText } from '../../ui/accountBalanceText';
import { TileText } from './TileText';
import { useOpenAccount } from './useOpenAccount';
import styles from '../../ui/Tile/Tile.module.css';

export function AccountTile({ account }: { account: Account }): React.JSX.Element {
  const openEditor = useOpenAccount(account.id);
  return (
    <button type="button" className={styles.tile} onClick={openEditor}>
      <IconChip color={account.color} icon={account.icon} />
      <TileText name={account.name} sub={accountBalanceText(account)} />
    </button>
  );
}
