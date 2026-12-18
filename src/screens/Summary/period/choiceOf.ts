import { currentPeriod } from '../../../domain/period/currentPeriod';
import type { Period } from '../../../domain/period/Period';
import type { SummaryInput } from '../cards/SummaryInput';
import { ribbonOf } from '../ribbonOf';
import type { PeriodChoice } from './PeriodChoice';

export function choiceOf(real: SummaryInput, chosen: Period | null): PeriodChoice {
  return { period: chosen ?? currentPeriod(real.today), periods: ribbonOf(real) };
}
