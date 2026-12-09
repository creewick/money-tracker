import { isInterestRecord } from '../../domain/search/isInterestRecord';
import { FormGroup } from '../../ui/Form/FormGroup';
import { OperationMerchantRow } from './OperationMerchantRow';
import { OperationNoteField } from './OperationNoteField';
import type { RecordProps } from './RecordProps';

export function OperationDetailGroups({ record }: RecordProps): React.JSX.Element | null {
  if (isInterestRecord(record)) return null;
  const rows = [<OperationMerchantRow key="m" record={record} />];
  return <FormGroup>{[...rows, <OperationNoteField key="n" record={record} />]}</FormGroup>;
}
