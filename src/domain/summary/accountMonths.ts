import type { CardMonth } from '../ledger/CardMonth';
import type { Ledger } from './Ledger';

export function accountMonths(ledger: Ledger, accountId: string): CardMonth[] {
  return [...(ledger.cardMonths.get(accountId)?.values() ?? [])];
}
