import { useSummaryLayout } from '../../state/useSummaryLayout';
import { arrangeCards } from './arrangeCards';
import { summaryEntries } from './cards/summaryEntries';
import type { SummaryContent } from './SummaryContent';
import { useSummaryInput } from './useSummaryInput';

export function useSummaryContent(): SummaryContent | null {
  const input = useSummaryInput();
  const layout = useSummaryLayout();
  if (input === null) return null;
  return { input, entries: arrangeCards(summaryEntries(input), layout) };
}
