import type { AmountEntry, AmountItem } from './AmountItem';

export function amountItems(entries: readonly AmountEntry[]): AmountItem[] {
  const total = entries.reduce((sum, entry) => sum + entry.amount, 0) || 1;
  const max = Math.max(1, ...entries.map((entry) => entry.amount));
  return entries.map((entry) => ({
    ...entry,
    share: entry.amount / total,
    fill: entry.amount / max,
  }));
}
