import { monthOf } from '../../../domain/dates/monthOf';
import { formatMoney } from '../../../domain/format/formatMoney';
import { formatMonthName } from '../../../domain/format/formatMonthName';
import type { CategoryAmount } from '../../../domain/summary/CategoryAmount';

export function categoriesFoot(rows: readonly CategoryAmount[], today: string): string {
  const total = rows.reduce((sum, row) => sum + row.amount, 0);
  const month = formatMonthName(monthOf(today));
  return total > 0 ? `${month}: потрачено ${formatMoney(total)}` : `${month}: трат пока нет`;
}
