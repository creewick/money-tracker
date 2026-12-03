import { loadAccounts } from '../data/loadAccounts';
import { saveAccounts } from '../data/saveAccounts';
import { upsertAccount } from '../domain/accounts/upsertAccount';
import { withStatementApplied } from '../domain/accounts/withStatementApplied';
import type { Statement } from '../domain/statement/Statement';
import type { ImportContext } from './ImportContext';
import type { ImportResult } from './ImportResult';
import { resolveAccount } from './resolveAccount';
import { storeStatement } from './storeStatement';

type Result = Promise<ImportResult | null>;

export async function importStatement(statement: Statement, context: ImportContext): Result {
  const stored = await loadAccounts(context.store);
  const target = await resolveAccount({ statement, accounts: stored }, context);
  if (target === null) return null;
  const added = await storeStatement(context.store, target.id, statement);
  const account = withStatementApplied(target, statement);
  const accounts = upsertAccount(stored, account);
  await saveAccounts(context.store, accounts);
  return { account, accounts, statement, added };
}
