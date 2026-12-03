import { isSame } from '../isSame';
import type { Statement } from '../statement/Statement';
import type { Account } from './Account';

export function isSameSource(account: Account, statement: Statement): boolean {
  return isSame(account.bank, statement.bank) && account.kind === statement.kind;
}
