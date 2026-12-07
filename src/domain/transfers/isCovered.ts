import type { Ledger } from '../summary/Ledger';

export function isCovered(ledger: Ledger, accountId: string, date: string): boolean {
  const months = [...(ledger.cardMonths.get(accountId)?.values() ?? [])];
  const sources = months.flatMap((month) => month.sources);
  return sources.some(({ from, to }) => from <= date && date <= to);
}
