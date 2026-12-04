import { prettyMerchantName } from '../merchants/prettyMerchantName';
import type { OperationRecord } from '../search/OperationRecord';
import { isOwnTransfer } from '../summary/isOwnTransfer';
import type { FlowKind } from './FlowKind';
import type { ForecastOperation } from './ForecastOperation';
import type { ForecastSource } from './ForecastSource';

export function forecastOperations(source: ForecastSource): ForecastOperation[] {
  const { records, categories, accountIds } = source;
  const kinds = new Map(categories.map((c) => [c.id, c.kind]));
  const counted = records.filter((r) => accountIds.has(r.accountId) && !isOwnTransfer(r.operation));
  return counted.flatMap((record) => toForecastOperation(record, kinds.get(record.categoryId)));
}

function toForecastOperation(
  record: OperationRecord,
  kind: string | undefined,
): ForecastOperation[] {
  if (!isFlow(kind)) return [];
  const { date, amount, merchant } = record.operation;
  const { categoryId, merchantKey } = record;
  return [{ date, amount, categoryId, merchantKey, name: prettyMerchantName(merchant), kind }];
}

function isFlow(kind: string | undefined): kind is FlowKind {
  return kind === 'income' || kind === 'expense';
}
