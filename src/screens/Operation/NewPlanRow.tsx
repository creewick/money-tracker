import type { OperationRecord } from '../../domain/search/OperationRecord';
import { ListRow } from '../../ui/ListRow/ListRow';
import { useOpenOperationPlan } from './useOpenOperationPlan';

type Props = { record: OperationRecord };

export function NewPlanRow({ record }: Props): React.JSX.Element {
  const title = 'Добавить повтор';
  return <ListRow title={title} tone="accent" onClick={useOpenOperationPlan(record, null)} />;
}
