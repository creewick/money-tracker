import type { OperationRecord } from '../search/OperationRecord';
import { prettyMerchantName } from './prettyMerchantName';
import type { MerchantSummary } from './MerchantSummary';

const OWN_TRANSFERS = new Set(['own_in', 'own_out']);

export function summarizeMerchants(records: readonly OperationRecord[]): MerchantSummary[] {
  const byKey = new Map<string, MerchantSummary>();
  records
    .filter((r) => !OWN_TRANSFERS.has(r.operation.type))
    .forEach((record) => {
      byKey.set(record.merchantKey, countIn(byKey.get(record.merchantKey), record));
    });
  return [...byKey.values()].sort((a, b) => b.count - a.count);
}

function countIn(summary: MerchantSummary | undefined, record: OperationRecord): MerchantSummary {
  if (summary !== undefined) return { ...summary, count: summary.count + 1 };
  const name = prettyMerchantName(record.operation.merchant);
  return { key: record.merchantKey, name, count: 1, categoryId: record.categoryId };
}
