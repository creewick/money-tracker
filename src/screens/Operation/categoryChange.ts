import { merchantKey } from '../../domain/merchants/merchantKey';
import { operationRef } from '../../domain/overrides/operationRef';
import type { OperationRecord } from '../../domain/search/OperationRecord';

type Change = { ref: string; merchantKey: string; categoryId: string; forMerchant: boolean };
type Choice = { categoryId: string; forMerchant: boolean };

export function categoryChange({ operation, accountId }: OperationRecord, choice: Choice): Change {
  const ref = operationRef(accountId, operation.key);
  return { ref, merchantKey: merchantKey(operation), ...choice };
}
