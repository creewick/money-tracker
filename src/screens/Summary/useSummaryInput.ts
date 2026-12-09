import type { SummaryInput } from './cards/SummaryInput';
import { summaryInputOf } from './summaryInputOf';
import { useSummarySource } from './useSummarySource';

export function useSummaryInput(): SummaryInput | null {
  return summaryInputOf(useSummarySource());
}
