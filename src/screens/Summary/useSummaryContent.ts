import { useSummaryLayout } from '../../state/useSummaryLayout';
import { arrangeCards } from './arrangeCards';
import { LOADING_CARDS } from './cards/LOADING_CARDS';
import { summaryEntries } from './cards/summaryEntries';
import type { SummaryContent } from './SummaryContent';
import { useSummaryInput } from './useSummaryInput';

export function useSummaryContent(): SummaryContent {
  const input = useSummaryInput();
  const layout = useSummaryLayout();
  if (input === null) return { editable: false, cards: LOADING_CARDS };
  return { editable: true, input, entries: arrangeCards(summaryEntries(input), layout) };
}
