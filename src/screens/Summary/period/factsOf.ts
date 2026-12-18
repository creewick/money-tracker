import { currentPeriod } from '../../../domain/period/currentPeriod';
import type { Period } from '../../../domain/period/Period';
import { samePeriod } from '../../../domain/period/samePeriod';
import type { PeriodFacts } from '../../../domain/overview/PeriodFacts';
import type { SummaryInput } from '../cards/SummaryInput';
import { periodFactsOf } from './periodFactsOf';

export function factsOf(real: SummaryInput, period: Period): PeriodFacts | null {
  return samePeriod(period, currentPeriod(real.today)) ? null : periodFactsOf(real, period);
}
