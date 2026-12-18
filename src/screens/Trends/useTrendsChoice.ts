import { useChosenPeriod } from '../../state/useChosenPeriod';
import { choiceOf } from '../Summary/period/choiceOf';
import type { PeriodChoice } from '../Summary/period/PeriodChoice';
import { useSummaryInput } from '../Summary/useSummaryInput';

export function useTrendsChoice(): PeriodChoice | null {
  const input = useSummaryInput();
  const chosen = useChosenPeriod();
  return input === null ? null : choiceOf(input, chosen);
}
