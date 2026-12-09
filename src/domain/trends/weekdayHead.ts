import { dateParts } from '../dates/dateParts';
import { monthOf } from '../dates/monthOf';
import { weekdayIndex } from '../dates/weekdayIndex';
import type { TrendHead } from './TrendHead';
import { weekdaySubject } from './weekdaySubject';

export function weekdayHead(date: string): TrendHead {
  const categoryId = weekdaySubject(weekdayIndex(date));
  return { kind: 'weekday', categoryId, month: monthOf(date), cutDay: dateParts(date).day };
}
