import { monthOf } from '../dates/monthOf';
import type { ForecastOperation } from '../forecast/ForecastOperation';
import { PLAN_RULES } from './PLAN_RULES';
import type { ScheduledPlan } from './ScheduledPlan';

type Input = {
  plan: ScheduledPlan;
  list: readonly ForecastOperation[];
  charged: ReadonlySet<string>;
  taken: Set<ForecastOperation>;
};

export function standInPayment({ plan, list, charged, taken }: Input): void {
  const month = list[0] === undefined ? '' : monthOf(list[0].date);
  if (month === '' || charged.has(month)) return;
  const gap = (o: ForecastOperation): number => Math.abs(o.amount - plan.amount) / -plan.amount;
  const fits = list.filter((o) => !taken.has(o) && o.categoryId === plan.plan.categoryId);
  const close = fits.filter((o) => gap(o) <= PLAN_RULES.amountTolerance);
  const best = close.reduce<ForecastOperation | null>((a, b) => (closer(a, b, gap) ? b : a), null);
  if (best !== null) taken.add(best);
}

function closer(
  a: ForecastOperation | null,
  b: ForecastOperation,
  gap: (o: ForecastOperation) => number,
): boolean {
  return a === null || gap(b) < gap(a);
}
