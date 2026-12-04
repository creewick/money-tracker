import { addDays } from '../dates/addDays';
import { roundMoney } from '../money/roundMoney';
import type { PlanPayment } from './PlanPayment';
import { PLAN_RULES } from './PLAN_RULES';

export function averagePaid(
  payments: ReadonlyMap<string, PlanPayment>,
  last: string,
): number | null {
  const from = addDays(last, -PLAN_RULES.averageDays);
  const recent = [...payments].filter(([date]) => date >= from && date <= last);
  if (recent.length === 0) return null;
  return roundMoney(recent.reduce((sum, [, p]) => sum + p.amount, 0) / recent.length);
}
