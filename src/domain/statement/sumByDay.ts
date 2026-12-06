import type { DatedValue } from '../../../dates/DatedValue';
import { roundMoney } from '../../../money/roundMoney';
import type { DepositRow } from './DepositRow';
import { KASPI_DEPOSIT_PATTERNS } from './KASPI_DEPOSIT_PATTERNS';

export function interestByDay(rows: readonly DepositRow[]): DatedValue[] {
  const byDay = new Map<string, number>();
  rows
    .filter((row) => KASPI_DEPOSIT_PATTERNS.interest.test(row.operation))
    .forEach((row) => byDay.set(row.date, roundMoney((byDay.get(row.date) ?? 0) + row.amount)));
  return [...byDay]
    .map(([date, value]) => ({ date, value }))
    .sort((a, b) => a.date.localeCompare(b.date));
}
