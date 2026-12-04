import { prettyMerchantName } from '../merchants/prettyMerchantName';
import type { OperationRecord } from '../search/OperationRecord';
import type { Plan } from './Plan';
import { PLAN_DEFAULTS } from './PLAN_DEFAULTS';

export function planFromOperation(
  { operation, categoryId, merchantKey }: OperationRecord,
  id: string,
): Plan {
  const { date, amount } = operation;
  const name = prettyMerchantName(operation.merchant);
  return { ...PLAN_DEFAULTS, id, name, amount, categoryId, date, merchantKey };
}
