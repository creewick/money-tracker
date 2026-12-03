import { BANKS } from '../banks/BANKS';
import type { Statement } from '../statement/Statement';
import type { Account } from './Account';
import { statementIdentifier } from './statementIdentifier';

const CONTRACT_SUFFIX_LENGTH = 3;

export function createAccountFor(statement: Statement, id: string): Account {
  const look = BANKS[statement.bank].accounts[statement.kind].defaults;
  const identifier = statementIdentifier(statement);
  const name = defaultName(statement, look.name);
  const { kind, bank } = statement;
  return { id, kind, bank, ...look, name, identifier, inBudget: true, balance: null };
}

function defaultName(statement: Statement, base: string): string {
  if (statement.kind === 'card' || statement.contract === null) return base;
  return `${base} ${statement.contract.slice(-CONTRACT_SUFFIX_LENGTH)}`;
}
