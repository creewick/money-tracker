import { useMemo } from 'react';
import type { DebtBalance } from '../domain/debts/DebtBalance';
import { debtBalances } from '../domain/debts/debtBalances';
import { useOperationRecords } from './useOperationRecords';

export function useDebts(): readonly DebtBalance[] {
  const records = useOperationRecords();
  return useMemo(() => debtBalances(records), [records]);
}
