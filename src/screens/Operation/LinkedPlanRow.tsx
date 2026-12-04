import { formatDayMonth } from '../../domain/format/formatDayMonth';
import type { Plan } from '../../domain/plans/Plan';
import type { OperationRecord } from '../../domain/search/OperationRecord';
import { ListRow } from '../../ui/ListRow/ListRow';
import { useOpenOperationPlan } from './useOpenOperationPlan';

type Props = { record: OperationRecord; plan: Plan; next: string };

export function LinkedPlanRow({ record, plan, next }: Props): React.JSX.Element {
  const open = useOpenOperationPlan(record, plan);
  return <ListRow title={formatDayMonth(next)} value={plan.name} onClick={open} />;
}
