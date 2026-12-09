import type { OperationRecord } from '../../domain/search/OperationRecord';
import { OperationCategorySection } from './OperationCategorySection';
import { OperationDetailGroups } from './OperationDetailGroups';
import { OperationHeader } from './OperationHeader';
import { OperationPlanGroup } from './OperationPlanGroup';

export function OperationEditor({ record }: { record: OperationRecord }): React.JSX.Element {
  return (
    <>
      <OperationHeader record={record} />
      <OperationDetailGroups record={record} />
      <OperationPlanGroup record={record} />
      <OperationCategorySection record={record} />
    </>
  );
}
