import type { DebtBalance } from '../../domain/debts/DebtBalance';
import type { DebtSide } from '../../domain/debts/DebtSide';
import { CalendarIcon } from '../../ui/icons/CalendarIcon';
import { CalendarPlusIcon } from '../../ui/icons/CalendarPlusIcon';
import { useDebtPlan } from './useDebtPlan';
import { useScheduleButton } from './useScheduleButton';

type Props = { debt: DebtBalance; side: DebtSide };

export function ScheduleDebtButton({ debt, side }: Props): React.JSX.Element {
  const scheduled = useDebtPlan(debt) !== null;
  return (
    <button {...useScheduleButton(debt, side, scheduled)}>
      {scheduled ? <CalendarIcon /> : <CalendarPlusIcon />}
    </button>
  );
}
