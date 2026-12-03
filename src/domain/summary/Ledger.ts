import type { Account } from '../accounts/Account';
import type { CardMonth } from '../ledger/CardMonth';
import type { DepositHistory } from '../ledger/DepositHistory';

export type Ledger = {
  accounts: readonly Account[];
  cardMonths: ReadonlyMap<string, ReadonlyMap<string, CardMonth>>;
  deposits: ReadonlyMap<string, DepositHistory>;
};
