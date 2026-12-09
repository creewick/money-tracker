import type { DebtBalance } from './DebtBalance';
import type { DebtSides } from './DebtSides';

const owed = (balance: DebtBalance): DebtBalance => ({ ...balance, amount: -balance.amount });

export function splitDebts(balances: readonly DebtBalance[]): DebtSides {
  return {
    owedToYou: balances.filter(({ amount }) => amount > 0),
    youOwe: balances.filter(({ amount }) => amount < 0).map(owed),
  };
}
