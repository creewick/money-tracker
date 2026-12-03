import type { Account } from '../../domain/accounts/Account';
import { saveAccount } from '../../state/saveAccount';

export function useAccountUpdate(account: Account): (patch: Partial<Account>) => void {
  return (patch) => {
    saveAccount({ ...account, ...patch });
  };
}
