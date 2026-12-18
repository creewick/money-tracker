import { yearOf } from '../dates/yearOf';
import type { Period } from './Period';

export function periodRibbon(months: readonly string[]): Period[] {
  return months.flatMap((month, index) => {
    const entry: Period = { kind: 'month', id: month };
    const closesYear = yearOf(month) !== yearOf(months[index + 1] ?? '');
    return closesYear ? [entry, { kind: 'year', id: yearOf(month) }] : [entry];
  });
}
