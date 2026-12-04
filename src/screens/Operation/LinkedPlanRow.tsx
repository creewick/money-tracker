import type { Plan } from '../../domain/plans/Plan';
import type { OperationRecord } from '../../domain/search/OperationRecord';
import { ListRow } from '../../ui/ListRow/ListRow';
import { useOpenOperationPlan } from './useOpenOperationPlan';

type Props = { record: OperationRecord; plan: Plan };

export function LinkedPlanRow({ record, plan }: Props): React.JSX.Element {
  const open = useOpenOperationPlan(record, plan);
  return <ListRow title="Повторяющийся платёж" value={plan.name} onClick={open} />;
}
