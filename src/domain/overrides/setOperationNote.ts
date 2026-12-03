import type { OperationOverrides } from './OperationOverrides';
import { withoutKey } from './withoutKey';

type Change = { ref: string; note: string; statementNote: string };

export function setOperationNote(
  overrides: OperationOverrides,
  change: Change,
): OperationOverrides {
  const notes = withoutKey(overrides.notes, change.ref);
  if (change.note.trim() !== change.statementNote) notes[change.ref] = change.note;
  return { ...overrides, notes };
}
