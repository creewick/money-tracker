import type { Period } from '../../domain/period/Period';
import type { SummaryLayout } from '../../domain/summaryLayout/SummaryLayout';
import { arrangeCards } from './arrangeCards';
import { summaryEntries } from './cards/summaryEntries';
import type { SummaryInput } from './cards/SummaryInput';
import { choiceOf } from './period/choiceOf';
import { factsOf } from './period/factsOf';
import { periodInput } from './period/periodInput';
import type { SummaryContent } from './SummaryContent';

export function summaryContentOf(
  real: SummaryInput,
  chosen: Period | null,
  layout: SummaryLayout,
): SummaryContent {
  const choice = choiceOf(real, chosen);
  const input = periodInput(real, choice.period);
  const entries = arrangeCards(summaryEntries(input), layout);
  return { input, choice, entries, facts: factsOf(real, choice.period) };
}
