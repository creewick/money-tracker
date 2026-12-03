import type { DatedValue } from '../dates/DatedValue';
import type { Statement } from '../statement/Statement';
import type { Account } from './Account';
import { statementIdentifier } from './statementIdentifier';

export function withStatementApplied(account: Account, statement: Statement): Account {
  const identifier = account.identifier ?? statementIdentifier(statement);
  return { ...account, identifier, balance: latestBalance(account.balance, statement) };
}

function latestBalance(current: DatedValue | null, statement: Statement): DatedValue | null {
  if (statement.closing === null) return current;
  if (current !== null && current.date > statement.to) return current;
  return { date: statement.to, value: statement.closing };
}
