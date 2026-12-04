import type { DateSpan } from '../analytics/DateSpan';
import { dateParts } from '../dates/dateParts';
import { datesBetween } from '../dates/datesBetween';
import { weekdayIndex } from '../dates/weekdayIndex';
import { MONTHS_NOMINATIVE } from '../format/MONTHS_NOMINATIVE';
import type { ChartMode } from '../periods/ChartMode';
import type { BalanceMark } from './BalanceMark';
import { SHORT_MONTHS } from './SHORT_MONTHS';
import { WEEKDAY_MARKS } from './WEEKDAY_MARKS';

type MarkText = (date: string) => string | null;

const firstOfMonth =
  (name: (month: number) => string | undefined): MarkText =>
  (date) => {
    const { day, month } = dateParts(date);
    return day === 1 ? (name(month) ?? null) : null;
  };

const MARK_TEXT: Record<ChartMode, MarkText> = {
  week: (date) => WEEKDAY_MARKS[weekdayIndex(date)] ?? null,
  month: (date) => (weekdayIndex(date) === 0 ? String(dateParts(date).day) : null),
  quarter: firstOfMonth((month) => SHORT_MONTHS[month - 1]),
  half: firstOfMonth((month) => SHORT_MONTHS[month - 1]),
  year: firstOfMonth((month) => MONTHS_NOMINATIVE[month - 1]?.[0]),
};

export function balanceMarks(period: DateSpan, mode: ChartMode): BalanceMark[] {
  return datesBetween(period.from, period.to).flatMap((date) => {
    const text = MARK_TEXT[mode](date);
    return text === null ? [] : [{ date, text }];
  });
}
