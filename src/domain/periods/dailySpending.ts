import type { CategoryKind } from '../categories/CategoryKind';
import type { OperationRecord } from '../search/OperationRecord';

type Records = readonly OperationRecord[];
type KindOf = (categoryId: string) => CategoryKind;

export function dailySpending(records: Records, kindOf: KindOf): Map<string, number> {
  const byDay = new Map<string, number>();
  const spent = records.filter((r) => r.operation.amount < 0 && kindOf(r.categoryId) === 'expense');
  spent.forEach(({ operation: { date, amount } }) => {
    byDay.set(date, (byDay.get(date) ?? 0) - amount);
  });
  return byDay;
}
