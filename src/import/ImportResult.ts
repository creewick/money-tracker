import type { Account } from '../domain/accounts/Account';
import type { Statement } from '../domain/statement/Statement';

export type ImportResult = {
  account: Account;
  accounts: readonly Account[];
  statement: Statement;
  added: number;
};
