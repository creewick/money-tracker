import type { DebtBalance } from '../../domain/debts/DebtBalance';
import type { DebtSide } from '../../domain/debts/DebtSide';

export type DebtRowProps = { debt: DebtBalance; side: DebtSide; scale: number };
