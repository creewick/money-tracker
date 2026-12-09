import type { OperationRecord } from '../search/OperationRecord';
import { DEBT_CATEGORY_ID } from './DEBT_CATEGORY_ID';

type Input = { merchant: string; amount: number; categoryId?: string };

export function debtRecord({
  merchant,
  amount,
  categoryId = DEBT_CATEGORY_ID,
}: Input): OperationRecord {
  const operation = { key: `${merchant}${String(amount)}`, date: '2030-03-01', amount };
  const full = { ...operation, type: 'transfer', merchant, note: '' } as const;
  return { operation: full, accountId: 'card', categoryId, merchantKey: merchant };
}
