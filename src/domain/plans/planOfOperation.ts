import type { OperationRecord } from '../search/OperationRecord';
import type { Plan } from './Plan';

export function planOfOperation(plans: readonly Plan[], record: OperationRecord): Plan | null {
  const sign = Math.sign(record.operation.amount);
  const own = plans.filter((p) => p.merchantKey === record.merchantKey && p.merchantKey !== '');
  return own.find((p) => Math.sign(p.amount) === sign) ?? null;
}
