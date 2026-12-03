import { accountsState } from '../../state/accountsState';
import { useValueStore } from '../../state/useValueStore';
import { AccountTile } from './AccountTile';

export function AccountTiles(): React.JSX.Element {
  const accounts = useValueStore(accountsState);
  return (
    <>
      {accounts.map((account) => (
        <AccountTile key={account.id} account={account} />
      ))}
    </>
  );
}
