import { dateParts } from '../dates/dateParts';
import { formatDayMonth } from '../format/formatDayMonth';
import { NBSP } from '../format/NBSP';
import type { Plan } from './Plan';
import { REPEAT_SCHEDULE_TEXTS } from './REPEAT_SCHEDULE_TEXTS';

function onceText(date: string, today: string): string {
  const { year } = dateParts(date);
  const suffix = year === dateParts(today).year ? '' : `${NBSP}${String(year)}`;
  return `${formatDayMonth(date)}${suffix}`;
}

export function planScheduleText(plan: Pick<Plan, 'repeat' | 'date'>, today: string): string {
  if (plan.repeat === 'once') return onceText(plan.date, today);
  return REPEAT_SCHEDULE_TEXTS[plan.repeat](plan.date);
}
