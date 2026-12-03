import { loadCardMonths } from '../data/loadCardMonths';
import { loadDepositHistory } from '../data/loadDepositHistory';
import { saveCardMonths } from '../data/saveCardMonths';
import { saveDepositHistory } from '../data/saveDepositHistory';
import { countNewOperations } from '../domain/ledger/countNewOperations';
import { mergeCardStatement } from '../domain/ledger/mergeCardStatement';
import { mergeDepositStatement } from '../domain/ledger/mergeDepositStatement';
import { monthsBetween } from '../domain/ledger/monthsBetween';
import type { CardStatement } from '../domain/statement/CardStatement';
import type { DepositStatement } from '../domain/statement/DepositStatement';
import type { Statement } from '../domain/statement/Statement';
import type { KeyValueStore } from '../storage/KeyValueStore';

export async function storeStatement(
  store: KeyValueStore,
  accountId: string,
  statement: Statement,
): Promise<number> {
  if (statement.kind === 'card') return storeCardStatement(store, accountId, statement);
  await storeDepositStatement(store, accountId, statement);
  return statement.balances.length;
}

async function storeCardStatement(
  store: KeyValueStore,
  accountId: string,
  statement: CardStatement,
): Promise<number> {
  const months = monthsBetween(statement.from, statement.to);
  const current = await loadCardMonths(store, { accountId, months });
  await saveCardMonths(store, accountId, mergeCardStatement(current, statement));
  return countNewOperations(current, statement);
}

async function storeDepositStatement(
  store: KeyValueStore,
  accountId: string,
  statement: DepositStatement,
): Promise<void> {
  const history = await loadDepositHistory(store, accountId);
  await saveDepositHistory(store, accountId, mergeDepositStatement(history, statement));
}
