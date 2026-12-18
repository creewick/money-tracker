import type { Period } from '../../../domain/period/Period';
import { periodToday } from '../../../domain/period/periodToday';
import type { SummaryInput } from '../cards/SummaryInput';
import { openAtPeriod } from './openAtPeriod';

export function periodInput(input: SummaryInput, period: Period): SummaryInput {
  const today = periodToday(period, input.today);
  const pastMonth = today !== input.today;
  const open = openAtPeriod(input.open, period);
  return { ...input, today, pastMonth, open, forecast: pastMonth ? null : input.forecast };
}
