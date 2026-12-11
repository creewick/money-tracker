import { monthOf } from '../dates/monthOf';
import type { Ledger } from '../summary/Ledger';
import { depositTotalOn } from './depositTotalOn';
import { monthEndOrToday } from './monthEndOrToday';

export function savingsAtMonthEnds(
  ledger: Ledger,
  months: readonly string[],
  today: string,
): (number | null)[] {
  return months.map((month) =>
    month > monthOf(today) ? null : depositTotalOn(ledger, monthEndOrToday(month, today)),
  );
}
