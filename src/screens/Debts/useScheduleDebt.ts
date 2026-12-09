import { useNavigation } from '../../app/useNavigation';
import type { DebtBalance } from '../../domain/debts/DebtBalance';
import type { DebtSide } from '../../domain/debts/DebtSide';
import { addDebtPlan } from './addDebtPlan';
import { useDebtPlan } from './useDebtPlan';

export function useScheduleDebt(debt: DebtBalance, side: DebtSide): () => void {
  const { open } = useNavigation();
  const existing = useDebtPlan(debt);
  return () => {
    open({ name: 'plan', planId: existing?.id ?? addDebtPlan(debt, side) });
  };
}
