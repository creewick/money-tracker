import { roundMoney } from '../money/roundMoney';
import type { DebtBalance } from './DebtBalance';

export function totalAmount(balances: readonly DebtBalance[]): number {
  return roundMoney(balances.reduce((total, { amount }) => total + amount, 0));
}
