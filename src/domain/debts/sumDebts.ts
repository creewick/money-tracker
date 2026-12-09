import type { DebtBalance } from './DebtBalance';
import type { DebtTotals } from './DebtTotals';
import { splitDebts } from './splitDebts';
import { totalAmount } from './totalAmount';

export function sumDebts(balances: readonly DebtBalance[]): DebtTotals {
  const { youOwe, owedToYou } = splitDebts(balances);
  return { youOwe: totalAmount(youOwe), owedToYou: totalAmount(owedToYou) };
}
