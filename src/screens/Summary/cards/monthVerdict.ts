import { monthOf } from '../../../domain/dates/monthOf';
import { formatMoney } from '../../../domain/format/formatMoney';
import { formatMonthName } from '../../../domain/format/formatMonthName';
import type { MonthTotals } from '../../../domain/summary/MonthTotals';

export function monthVerdict(totals: MonthTotals, today: string): string {
  const month = formatMonthName(monthOf(today));
  const net = totals.income - totals.expenses;
  if (totals.income === 0 && totals.expenses === 0) return `${month}: операций пока нет`;
  return net >= 0
    ? `${month}: в плюсе на ${formatMoney(net)}`
    : `${month}: в минусе на ${formatMoney(-net)}`;
}
