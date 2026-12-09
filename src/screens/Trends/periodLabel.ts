import type { Trend } from '../../domain/trends/Trend';
import { monthLabel } from './monthLabel';
import { weekdayLabel } from './weekdayLabel';

export function periodLabel(trend: Trend): string {
  return trend.kind === 'weekday' ? weekdayLabel(trend) : monthLabel(trend.month);
}
