import type { CardMonth } from '../ledger/CardMonth';
import { endOfDayBalances } from '../statement/endOfDayBalances';
import type { StatementOperation } from '../statement/StatementOperation';

type Input = { from: string; to: string; opening: number };

export function demoCardMonth(
  { from, to, opening }: Input,
  operations: readonly StatementOperation[],
): CardMonth {
  let closing = opening;
  const rows = operations.map(({ date, amount }) => ({ date, balanceAfter: (closing += amount) }));
  const balances = endOfDayBalances(from, opening, rows);
  return { operations, balances, sources: [{ from, to, opening, closing }] };
}
