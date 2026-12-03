import type { DepositStatement } from '../statement/DepositStatement';
import type { DepositHistory } from './DepositHistory';
import { replaceWithin } from './replaceWithin';

export function mergeDepositStatement(
  history: DepositHistory,
  statement: DepositStatement,
): DepositHistory {
  return {
    balances: replaceWithin(history.balances, statement.balances, statement),
    interest: replaceWithin(history.interest, statement.interest, statement),
  };
}
