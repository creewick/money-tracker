import type { OperationRecord } from '../search/OperationRecord';
import type { Plan } from './Plan';

/** Планы того же продавца и того же направления, что и операция. */
export function plansOfOperation(plans: readonly Plan[], record: OperationRecord): Plan[] {
  const sign = Math.sign(record.operation.amount);
  const own = plans.filter((p) => p.merchantKey === record.merchantKey && p.merchantKey !== '');
  return own.filter((p) => Math.sign(p.amount) === sign);
}
