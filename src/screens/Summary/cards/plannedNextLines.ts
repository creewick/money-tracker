import type { ScheduleItem } from '../../../domain/plans/ScheduleItem';
import type { PlannedLine } from './PlannedLine';

function lineOf(item: ScheduleItem): PlannedLine {
  const name = item.source === 'plan' ? item.plan.name : item.name;
  return { name, date: item.date, amount: item.amount, categoryId: item.categoryId };
}

export function plannedNextLines(items: readonly ScheduleItem[], count: number): PlannedLine[] {
  return items.slice(0, count).map(lineOf);
}
