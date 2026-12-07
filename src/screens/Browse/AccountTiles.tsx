import type { Account } from '../../domain/accounts/Account';
import { accountsState } from '../../state/accountsState';
import { moveAccount } from '../../state/moveAccount';
import { useValueStore } from '../../state/useValueStore';
import { ReorderList } from '../../ui/Reorder/ReorderList';
import { confirmAndDeleteAccount } from '../Account/confirmAndDeleteAccount';
import { AccountTile } from './AccountTile';

const render = (account: Account): React.JSX.Element => <AccountTile account={account} />;

const remove = (account: Account): void => {
  void confirmAndDeleteAccount(account, () => undefined);
};

export function AccountTiles(): React.JSX.Element {
  const accounts = useValueStore(accountsState);
  return <ReorderList items={accounts} render={render} onMove={moveAccount} onRemove={remove} />;
}
