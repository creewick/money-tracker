import { useOpenTab } from '../../app/useOpenTab';
import { useSummaryLayout } from '../../state/useSummaryLayout';
import { arrangeCards } from './arrangeCards';
import { emptySummaryCard } from './cards/emptySummaryCard';
import { LOADING_CARDS } from './cards/LOADING_CARDS';
import { summaryEntries } from './cards/summaryEntries';
import type { SummaryContent } from './SummaryContent';
import { useSummaryInput } from './useSummaryInput';

export function useSummaryContent(): SummaryContent {
  const input = useSummaryInput();
  const layout = useSummaryLayout();
  const openBrowse = useOpenTab('browse');
  if (input === null) return { editable: false, cards: LOADING_CARDS };
  if (input.ledger.accounts.length === 0) {
    return { editable: false, cards: [emptySummaryCard(openBrowse)] };
  }
  return { editable: true, input, entries: arrangeCards(summaryEntries(input), layout) };
}
