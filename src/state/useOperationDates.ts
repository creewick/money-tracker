import { useMemo } from 'react';
import { useOperationRecords } from './useOperationRecords';

export function useOperationDates(): readonly string[] {
  const records = useOperationRecords();
  return useMemo(() => records.map((r) => r.operation.date), [records]);
}
