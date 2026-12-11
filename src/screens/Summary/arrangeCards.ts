import { arrangeIds } from '../../domain/summaryLayout/arrangeIds';
import { cardSizeOf } from '../../domain/summaryLayout/cardSizeOf';
import type { SummaryLayout } from '../../domain/summaryLayout/SummaryLayout';
import type { ArrangedCard } from './ArrangedCard';
import type { SummaryEntry } from './SummaryEntry';

type Present = Pick<ArrangedCard, 'id' | 'card'>;

function presentOf(entries: readonly SummaryEntry[]): Present[] {
  return entries.flatMap(({ id, card }) => (card === null ? [] : [{ id, card }]));
}

function arrangedOf(
  present: readonly Present[],
  layout: SummaryLayout,
  id: string,
): ArrangedCard[] {
  const found = present.find((entry) => entry.id === id);
  if (found === undefined) return [];
  return [{ ...found, hidden: layout.hidden.includes(id), size: cardSizeOf(layout, id) }];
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
