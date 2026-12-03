import { matchesDateQuery } from './matchesDateQuery';
import { parseDateQuery } from './parseDateQuery';
import { periodChip } from './periodChip';
import type { SearchChip } from './SearchChip';

const MAX_HINTS = 3;

export function periodHints(text: string, datesNewestFirst: readonly string[]): SearchChip[] {
  const query = parseDateQuery(text);
  if (query === null) return [];
  const chips = datesNewestFirst
    .filter((date) => matchesDateQuery(date, query))
    .map((date) => periodChip(date, query.day === null));
  return chips
    .filter((chip, index) => chips.findIndex((c) => c.id === chip.id) === index)
    .slice(0, MAX_HINTS);
}
