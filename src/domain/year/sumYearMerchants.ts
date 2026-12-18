import type { Category } from '../categories/Category';
import { operationKind } from '../categories/operationKind';
import { yearOf } from '../dates/yearOf';
import { merchantNameIn } from '../merchants/merchantNameIn';
import type { MerchantSummary } from '../merchants/MerchantSummary';
import { roundMoney } from '../money/roundMoney';
import type { OperationRecord } from '../search/OperationRecord';
import type { MerchantTotal } from './MerchantTotal';

type Input = {
  records: readonly OperationRecord[];
  categories: readonly Category[];
  merchants: readonly MerchantSummary[];
  year: string;
};

export function sumYearMerchants(input: Input): MerchantTotal[] {
  const totals = new Map<string, MerchantTotal>();
  for (const record of spendingOf(input)) {
    totals.set(record.merchantKey, addTo(totals.get(record.merchantKey), record, input.merchants));
  }
  return [...totals.values()]
    .map((total) => ({ ...total, amount: roundMoney(total.amount) }))
    .filter((total) => total.amount > 0)
    .sort((a, b) => b.amount - a.amount);
}

function spendingOf({ records, categories, year }: Input): OperationRecord[] {
  return records.filter(
    ({ operation }) =>
      yearOf(operation.date) === year && operationKind(operation, categories) === 'expense',
  );
}

function addTo(
  total: MerchantTotal | undefined,
  record: OperationRecord,
  merchants: readonly MerchantSummary[],
): MerchantTotal {
  const { amount } = record.operation;
  const bought = amount < 0 ? 1 : 0;
  if (total === undefined) return firstTotal(record, merchants);
  return { ...total, amount: total.amount - amount, count: total.count + bought };
}

function firstTotal(record: OperationRecord, merchants: readonly MerchantSummary[]): MerchantTotal {
  const { merchantKey: key, categoryId, operation } = record;
  const name = merchantNameIn(merchants, record);
  return { key, name, categoryId, amount: -operation.amount, count: operation.amount < 0 ? 1 : 0 };
}
