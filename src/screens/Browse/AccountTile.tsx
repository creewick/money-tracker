import type { Account } from '../../domain/accounts/Account';
import { AccountChip } from '../../ui/AccountChip/AccountChip';
import { accountBalanceText } from '../../ui/accountBalanceText';
import { TileText } from './TileText';
import { useOpenAccount } from './useOpenAccount';
import styles from '../../ui/Tile/Tile.module.css';

export function AccountTile({ account }: { account: Account }): React.JSX.Element {
  const openEditor = useOpenAccount(account.id);
  return (
    <button type="button" className={styles.tile} onClick={openEditor}>
      <AccountChip account={account} />
      <TileText name={account.name} sub={accountBalanceText(account)} />
    </button>
  );
}
