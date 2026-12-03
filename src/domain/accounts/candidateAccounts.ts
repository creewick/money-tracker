import type { Statement } from '../statement/Statement';
import type { Account } from './Account';
import { isSameSource } from './isSameSource';
import { statementIdentifier } from './statementIdentifier';

export function candidateAccounts(accounts: readonly Account[], statement: Statement): Account[] {
  const identifier = statementIdentifier(statement);
  const unbound = (a: Account): boolean => a.identifier === null || identifier === null;
  return accounts.filter((a) => isSameSource(a, statement) && unbound(a));
}
