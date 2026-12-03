import { noteOf } from '../../domain/overrides/noteOf';
import { operationRef } from '../../domain/overrides/operationRef';
import { setOperationNote } from '../../domain/overrides/setOperationNote';
import { updateOverrides } from '../../state/updateOverrides';
import { TextField } from '../../ui/Form/TextField';
import type { RecordProps } from './RecordProps';

export function OperationNoteField({
  record: { operation, accountId },
}: RecordProps): React.JSX.Element {
  const ref = operationRef(accountId, operation.key);
  const save = (note: string): void => {
    updateOverrides((all) => setOperationNote(all, { ref, note, statementNote: operation.note }));
  };
  return <TextField label="Примечание" value={noteOf(operation)} onChange={save} />;
}
