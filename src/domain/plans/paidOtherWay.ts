import { monthOf } from '../dates/monthOf';
import type { ForecastOperation } from '../forecast/ForecastOperation';
import { groupBy } from '../forecast/groupBy';
import type { ScheduledPlan } from './ScheduledPlan';
import { standInPayment } from './standInPayment';

type Operations = readonly ForecastOperation[];
type Plans = readonly ScheduledPlan[];

export function paidOtherWay(ops: Operations, plans: Plans): Set<ForecastOperation> {
  const months = expensesByMonth(ops, plans);
  const taken = new Set<ForecastOperation>();
  for (const plan of plans.filter(isMonthlyExpense)) {
    const charged = chargedMonths(plan, ops);
    for (const list of months) standInPayment({ plan, list, charged, taken });
  }
  return taken;
}

function expensesByMonth(ops: Operations, plans: Plans): ForecastOperation[][] {
  const keys = new Set(plans.map((p) => p.plan.merchantKey));
  const spent = ops.filter((o) => o.kind === 'expense' && !keys.has(o.merchantKey));
  return [...groupBy(spent, (o) => monthOf(o.date)).values()];
}

function isMonthlyExpense({ plan, amount }: ScheduledPlan): boolean {
  return plan.repeat === 'month' && amount < 0 && plan.categoryId !== '';
}

function chargedMonths({ plan }: ScheduledPlan, ops: Operations): ReadonlySet<string> {
  const own = ops.filter((o) => o.merchantKey === plan.merchantKey && o.amount < 0);
  return new Set(plan.merchantKey === '' ? [] : own.map((o) => monthOf(o.date)));
}
