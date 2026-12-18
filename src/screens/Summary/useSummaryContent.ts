import { useChosenPeriod } from '../../state/useChosenPeriod';
import { useSummaryLayout } from '../../state/useSummaryLayout';
import type { SummaryContent } from './SummaryContent';
import { summaryContentOf } from './summaryContentOf';
import { useSummaryInput } from './useSummaryInput';

export function useSummaryContent(): SummaryContent | null {
  const [input, layout, chosen] = [useSummaryInput(), useSummaryLayout(), useChosenPeriod()];
  return input === null ? null : summaryContentOf(input, chosen, layout);
}
