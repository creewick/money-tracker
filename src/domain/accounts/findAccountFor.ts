import type { Statement } from '../statement/Statement';
import type { Account } from './Account';
import { isSameSource } from './isSameSource';
import { statementIdentifier } from './statementIdentifier';

export function findAccountFor(accounts: readonly Account[], statement: Statement): Account | null {
  const identifier = statementIdentifier(statement);
  if (identifier === null) return null;
  const match = accounts.find((a) => isSameSource(a, statement) && a.identifier === identifier);
  return match ?? null;
}
