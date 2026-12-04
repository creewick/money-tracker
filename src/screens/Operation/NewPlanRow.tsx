import type { OperationRecord } from '../../domain/search/OperationRecord';
import { ListRow } from '../../ui/ListRow/ListRow';
import { useOpenOperationPlan } from './useOpenOperationPlan';

type Props = { record: OperationRecord; linked: boolean };

export function NewPlanRow({ record, linked }: Props): React.JSX.Element {
  const title = linked ? 'Новый повторяющийся платёж' : 'Сделать повторяющейся';
  return <ListRow title={title} tone="accent" onClick={useOpenOperationPlan(record, null)} />;
}
