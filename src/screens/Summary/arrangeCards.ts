import { arrangeIds } from '../../domain/summaryLayout/arrangeIds';
import type { SummaryLayout } from '../../domain/summaryLayout/SummaryLayout';
import type { ArrangedCard } from './ArrangedCard';
import type { SummaryEntry } from './SummaryEntry';

type Present = Omit<ArrangedCard, 'hidden'>;

function presentOf(entries: readonly SummaryEntry[]): Present[] {
  return entries.flatMap(({ id, card }) => (card === null ? [] : [{ id, card }]));
}

function arrangedOf(
  present: readonly Present[],
  layout: SummaryLayout,
  id: string,
): ArrangedCard[] {
  const found = present.find((entry) => entry.id === id);
  return found === undefined ? [] : [{ ...found, hidden: layout.hidden.includes(id) }];
}

function orderOf(present: readonly Present[], layout: SummaryLayout): string[] {
  return arrangeIds(
    present.map(({ id }) => id),
    layout,
  );
}

export function arrangeCards(
  entries: readonly SummaryEntry[],
  layout: SummaryLayout,
): ArrangedCard[] {
  const present = presentOf(entries);
  return orderOf(present, layout).flatMap((id) => arrangedOf(present, layout, id));
}
