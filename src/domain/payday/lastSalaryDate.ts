import type { ForecastOperation } from '../forecast/ForecastOperation';
import { PAYDAY_RULES } from './PAYDAY_RULES';

type Operations = readonly ForecastOperation[];

export function lastSalaryDate(operations: Operations, today: string): string | null {
  const paid = (o: ForecastOperation): boolean =>
    o.categoryId === PAYDAY_RULES.salaryCategoryId && o.amount > 0 && o.date <= today;
  const dates = operations.filter(paid).map((o) => o.date);
  return dates.sort().at(-1) ?? null;
}
