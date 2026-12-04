import type { OperationRecord } from '../../domain/search/OperationRecord';
import { FormGroup } from '../../ui/Form/FormGroup';
import { OperationCategorySection } from './OperationCategorySection';
import { OperationHeader } from './OperationHeader';
import { OperationNoteField } from './OperationNoteField';
import { OperationPlanGroup } from './OperationPlanGroup';

export function OperationEditor({ record }: { record: OperationRecord }): React.JSX.Element {
  return (
    <>
      <OperationHeader record={record} />
      <FormGroup>{<OperationNoteField record={record} />}</FormGroup>
      <OperationPlanGroup record={record} />
      <OperationCategorySection record={record} />
    </>
  );
}
