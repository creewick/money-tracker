import { useMemo } from 'react';
import type { OperationRecord } from '../domain/search/OperationRecord';
import { operationRecords } from '../domain/search/operationRecords';
import { useCategories } from './useCategories';
import { useLedger } from './useLedger';

export function useOperationRecords(): readonly OperationRecord[] {
  const ledger = useLedger();
  const categories = useCategories();
  return useMemo(
    () => (ledger === null ? [] : operationRecords(ledger, categories)),
    [ledger, categories],
  );
}
