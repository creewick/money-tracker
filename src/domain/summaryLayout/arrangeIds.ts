import type { SummaryLayout } from './SummaryLayout';

export function arrangeIds(ids: readonly string[], { order }: SummaryLayout): string[] {
  const known = order.filter((id) => ids.includes(id));
  return [...known, ...ids.filter((id) => !known.includes(id))];
}
