import type { Purchase } from './Purchase';
import { purchasesUpTo } from './purchasesUpTo';
import { TRENDS } from './TRENDS';

export function monthTotal(list: readonly Purchase[], month: string): number {
  return purchasesUpTo(list, month, TRENDS.wholeMonth).reduce((sum, p) => sum + p.amount, 0);
}
