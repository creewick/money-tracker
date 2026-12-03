import type { Account } from '../../domain/accounts/Account';
import { AccountAppearance } from './AccountAppearance';
import { AccountFields } from './AccountFields';
import { DeleteAccountButton } from './DeleteAccountButton';
import { useAccountUpdate } from './useAccountUpdate';

export function AccountEditor({ account }: { account: Account }): React.JSX.Element {
  const update = useAccountUpdate(account);
  return (
    <>
      <AccountFields account={account} update={update} />
      <AccountAppearance account={account} update={update} />
      <DeleteAccountButton account={account} />
    </>
  );
}
