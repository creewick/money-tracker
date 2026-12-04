import { dateParts } from '../dates/dateParts';
import { weekdayIndex } from '../dates/weekdayIndex';
import { formatDayMonth } from '../format/formatDayMonth';
import { NBSP } from '../format/NBSP';
import type { Plan } from './Plan';

const WEEKDAYS_ON = [
  'в понедельник',
  'во вторник',
  'в среду',
  'в четверг',
  'в пятницу',
  'в субботу',
  'в воскресенье',
];

export function planScheduleText(plan: Pick<Plan, 'repeat' | 'date'>, today: string): string {
  const { date } = plan;
  if (plan.repeat === 'week') return `каждую неделю ${WEEKDAYS_ON[weekdayIndex(date)] ?? ''}`;
  if (plan.repeat === 'year') return `каждый год, ${formatDayMonth(date)}`;
  if (plan.repeat === 'month') return `каждый месяц, ${String(dateParts(date).day)}-го`;
  const year =
    dateParts(date).year === dateParts(today).year ? '' : `${NBSP}${String(dateParts(date).year)}`;
  return `${formatDayMonth(date)}${year}`;
}
