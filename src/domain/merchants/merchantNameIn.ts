import type { OperationRecord } from '../search/OperationRecord';
import type { MerchantSummary } from './MerchantSummary';
import { prettyMerchantName } from './prettyMerchantName';

export function merchantNameIn(
  merchants: readonly MerchantSummary[],
  { merchantKey, operation }: OperationRecord,
): string {
  const found = merchants.find((merchant) => merchant.key === merchantKey);
  return found?.name ?? prettyMerchantName(operation.merchant);
}
