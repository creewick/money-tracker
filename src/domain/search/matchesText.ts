import { noteOf } from '../overrides/noteOf';
import type { OperationRecord } from './OperationRecord';

const SPACES = /\s/g;

export function matchesText(record: OperationRecord, text: string, categoryName: string): boolean {
  const needle = text.trim().toLowerCase();
  if (needle === '') return true;
  const { merchant, amount } = record.operation;
  const note = noteOf(record.operation);
  const hay = `${merchant} ${note} ${categoryName} ${String(Math.abs(amount))}`.toLowerCase();
  return hay.includes(needle) || hay.includes(needle.replace(SPACES, '').replace(',', '.'));
}
