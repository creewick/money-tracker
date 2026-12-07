import type { StatementOperation } from '../statement/StatementOperation';

export function commentOf({ userNote }: StatementOperation): string {
  return userNote?.trim() ?? '';
}
