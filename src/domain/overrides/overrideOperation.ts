import { merchantKey } from '../merchants/merchantKey';
import type { StatementOperation } from '../statement/StatementOperation';
import type { OperationOverrides } from './OperationOverrides';
import { operationRef } from './operationRef';

type Op = StatementOperation;
type All = OperationOverrides;

export function overrideOperation(op: Op, accountId: string, all: All): Op {
  const ref = operationRef(accountId, op.key);
  const category = all.categories[ref] ?? all.merchants[merchantKey(op)];
  const userNote = all.notes[ref];
  const withCategory = category === undefined ? op : { ...op, category };
  return userNote === undefined ? withCategory : { ...withCategory, userNote };
}
