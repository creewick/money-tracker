import { isInterestRecord } from '../../domain/search/isInterestRecord';
import { FormGroup } from '../../ui/Form/FormGroup';
import { OperationNoteField } from './OperationNoteField';
import type { RecordProps } from './RecordProps';

/** Заметка к строке выписки: у процентов депозита её нет. */
export function OperationNoteGroup({ record }: RecordProps): React.JSX.Element | null {
  if (isInterestRecord(record)) return null;
  return <FormGroup>{<OperationNoteField record={record} />}</FormGroup>;
}
