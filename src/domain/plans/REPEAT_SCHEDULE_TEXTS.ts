import { dateParts } from '../dates/dateParts';
import { weekdayIndex } from '../dates/weekdayIndex';
import { formatDayMonth } from '../format/formatDayMonth';
import type { PlanRepeat } from './PlanRepeat';
import { WEEKDAYS_ON } from './WEEKDAYS_ON';

type Repeating = Exclude<PlanRepeat, 'once'>;

const weekday = (date: string): string => WEEKDAYS_ON[weekdayIndex(date)] ?? '';
const monthDay = (date: string): string => `${String(dateParts(date).day)}-го`;

export const REPEAT_SCHEDULE_TEXTS: Readonly<Record<Repeating, (date: string) => string>> = {
  week: (date) => `каждую неделю ${weekday(date)}`,
  biweek: (date) => `каждые 2 недели ${weekday(date)}`,
  month: (date) => `каждый месяц, ${monthDay(date)}`,
  quarter: (date) => `раз в 3 месяца, ${monthDay(date)}`,
  halfyear: (date) => `раз в 6 месяцев, ${monthDay(date)}`,
  year: (date) => `каждый год, ${formatDayMonth(date)}`,
};
