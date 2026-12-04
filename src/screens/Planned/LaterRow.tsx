import { bindScreen } from '../../app/bindScreen';
import { useNavigation } from '../../app/useNavigation';
import type { Plan } from '../../domain/plans/Plan';
import { planScheduleText } from '../../domain/plans/planScheduleText';
import { PlannedRow } from './PlannedRow';

export function LaterRow({ plan, today }: { plan: Plan; today: string }): React.JSX.Element {
  const onClick = bindScreen(useNavigation().open, { name: 'plan', planId: plan.id });
  const { name, amount, categoryId, averaged } = plan;
  const row = { name, amount, categoryId, approximate: averaged, onClick };
  return <PlannedRow {...row} note={planScheduleText(plan, today)} />;
}
