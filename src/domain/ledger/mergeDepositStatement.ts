import type { DepositStatement } from '../statement/DepositStatement';
import type { DepositHistory } from './DepositHistory';
import { replaceWithin } from './replaceWithin';

export function mergeDepositStatement(
  history: DepositHistory,
  statement: DepositStatement,
): DepositHistory {
  const balances = replaceWithin(history.balances, statement.balances, statement);
  const interest = replaceWithin(history.interest, statement.interest, statement);
  const topUps = replaceWithin(history.topUps ?? [], statement.topUps ?? [], statement);
  return { balances, interest, ...(topUps.length === 0 ? {} : { topUps }) };
}
