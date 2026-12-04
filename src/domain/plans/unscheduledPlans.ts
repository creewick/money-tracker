import type { Plan } from './Plan';
import type { ScheduleItem } from './ScheduleItem';

export function unscheduledPlans(plans: readonly Plan[], items: readonly ScheduleItem[]): Plan[] {
  const shown = new Set(items.flatMap((item) => (item.source === 'plan' ? [item.plan.id] : [])));
  return plans.filter((plan) => !shown.has(plan.id));
}
