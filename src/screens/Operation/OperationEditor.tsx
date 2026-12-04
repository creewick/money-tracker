import type { OperationRecord } from '../../domain/search/OperationRecord';
import { OperationCategorySection } from './OperationCategorySection';
import { OperationHeader } from './OperationHeader';
import { OperationNoteGroup } from './OperationNoteGroup';
import { OperationPlanGroup } from './OperationPlanGroup';

export function OperationEditor({ record }: { record: OperationRecord }): React.JSX.Element {
  return (
    <>
      <OperationHeader record={record} />
      <OperationNoteGroup record={record} />
      <OperationPlanGroup record={record} />
      <OperationCategorySection record={record} />
    </>
  );
}
