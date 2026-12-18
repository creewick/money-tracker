import { balanceOnDate } from '../../../domain/balance/balanceOnDate';
import type { DatedValue } from '../../../domain/dates/DatedValue';
import { totalBalance } from '../../../domain/summary/totalBalance';
import type { SummaryInput } from './SummaryInput';

export function balanceTotal({
  ledger,
  timeline,
  today,
  pastMonth,
}: SummaryInput): DatedValue | null {
  if (!pastMonth) return totalBalance(ledger);
  return timeline === null ? null : balanceOnDate(timeline, today);
}
