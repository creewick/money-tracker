import type { DebtBalance } from '../../domain/debts/DebtBalance';
import type { DebtSide } from '../../domain/debts/DebtSide';

export type DebtListProps = {
  title: string;
  side: DebtSide;
  debts: readonly DebtBalance[];
  scale: number;
};
