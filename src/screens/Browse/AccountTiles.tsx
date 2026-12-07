import type { Account } from '../../domain/accounts/Account';
import { useAccounts } from '../../state/useAccounts';
import { moveAccount } from '../../state/moveAccount';
import { ReorderList } from '../../ui/Reorder/ReorderList';
import { confirmAndDeleteAccount } from '../Account/confirmAndDeleteAccount';
import { AccountTile } from './AccountTile';

const render = (account: Account): React.JSX.Element => <AccountTile account={account} />;

const remove = (account: Account): void => {
  void confirmAndDeleteAccount(account, () => undefined);
};

export function AccountTiles(): React.JSX.Element {
  const accounts = useAccounts();
  return <ReorderList items={accounts} render={render} onMove={moveAccount} onRemove={remove} />;
}
