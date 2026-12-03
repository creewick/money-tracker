import type { Account } from '../domain/accounts/Account';
import { candidateAccounts } from '../domain/accounts/candidateAccounts';
import { createAccountFor } from '../domain/accounts/createAccountFor';
import { findAccountFor } from '../domain/accounts/findAccountFor';
import type { Statement } from '../domain/statement/Statement';
import type { AccountChoice, ImportContext } from './ImportContext';

type Target = { statement: Statement; accounts: readonly Account[] };
type Resolved = Promise<Account | null>;

export async function resolveAccount(
  { statement, accounts }: Target,
  context: ImportContext,
): Resolved {
  const known = findAccountFor(accounts, statement);
  if (known !== null) return known;
  const choice = await chooseAccount(statement, candidateAccounts(accounts, statement), context);
  return choice === 'new' ? createAccountFor(statement, context.newId()) : choice;
}

function chooseAccount(
  statement: Statement,
  candidates: readonly Account[],
  context: ImportContext,
): Promise<AccountChoice> {
  if (candidates.length === 0) return Promise.resolve('new');
  return context.chooseAccount(statement, candidates);
}
