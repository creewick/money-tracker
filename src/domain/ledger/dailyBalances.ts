import type { DatedValue } from '../dates/DatedValue';
import { datesBetween } from '../dates/datesBetween';
import { roundMoney } from '../money/roundMoney';
import type { CardStatement } from '../statement/CardStatement';

export function dailyBalances(statement: CardStatement): DatedValue[] {
  const days = datesBetween(statement.from, statement.to);
  const deltas = days.map((date) => movesOn(statement, date));
  const start = startingBalance(statement, deltas);
  if (start === null) return [];
  const totals = runningTotals(deltas, start);
  return days.map((date, index) => ({ date, value: totals[index] ?? start }));
}

function movesOn(statement: CardStatement, date: string): number {
  return statement.operations.filter((o) => o.date === date).reduce((sum, o) => sum + o.amount, 0);
}

function startingBalance(statement: CardStatement, deltas: readonly number[]): number | null {
  if (statement.closing === null) return statement.opening;
  return statement.closing - deltas.reduce((sum, delta) => sum + delta, 0);
}

function runningTotals(deltas: readonly number[], start: number): number[] {
  const totals: number[] = [];
  deltas.reduce((sum, delta) => {
    totals.push(roundMoney(sum + delta));
    return sum + delta;
  }, start);
  return totals;
}
