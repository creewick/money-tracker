import type { DateSpan } from '../analytics/DateSpan';
import type { BalancePoint } from '../balance/BalancePoint';
import { pageDates } from '../balance/pageDates';
import type { MonthSpan } from '../monthly/MonthSpan';
import type { SavingsBasis } from './SavingsBasis';
import { savingsPointOn } from './savingsPointOn';

export function savingsPagePoints(
  basis: SavingsBasis,
  period: DateSpan,
  span: MonthSpan,
): BalancePoint[] {
  return pageDates(period, span, basis.today)
    .map((date) => savingsPointOn(basis, date))
    .filter((point) => point !== null);
}
