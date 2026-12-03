import type { UnkeyedOperation } from '../../UnkeyedOperation';
import { classifyOperation } from './classifyOperation';
import type { RawOperation } from './RawOperation';

export function toUnkeyedOperation(raw: RawOperation): UnkeyedOperation {
  const merchant = raw.details.trim();
  const note = raw.notes.join(' · ');
  const type = classifyOperation(raw.operation);
  return { date: raw.date, amount: raw.amount, type, merchant, note };
}
