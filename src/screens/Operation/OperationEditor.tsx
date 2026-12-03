import type { OperationRecord } from '../../domain/search/OperationRecord';
import { FormGroup } from '../../ui/Form/FormGroup';
import { OperationCategorySection } from './OperationCategorySection';
import { OperationHeader } from './OperationHeader';
import { OperationNoteField } from './OperationNoteField';

export function OperationEditor({ record }: { record: OperationRecord }): React.JSX.Element {
  return (
    <>
      <OperationHeader record={record} />
      <FormGroup>{<OperationNoteField record={record} />}</FormGroup>
      <OperationCategorySection record={record} />
    </>
  );
}
