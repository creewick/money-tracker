import { usePlans } from '../../state/usePlans';
import { useScheduleInput } from '../../state/useScheduleInput';
import { PlannedEmpty } from './PlannedEmpty';
import { PlannedMonths } from './PlannedMonths';

export function PlannedScreen(): React.JSX.Element {
  const input = useScheduleInput();
  const plans = usePlans();
  if (plans.length === 0 && input.model.recurring.length === 0) return <PlannedEmpty />;
  return <PlannedMonths input={input} />;
}
