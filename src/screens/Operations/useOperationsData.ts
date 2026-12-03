import { useMemo } from 'react';
import { localToday } from '../../state/localToday';
import { useCategories } from '../../state/useCategories';
import { useOperationRecords } from '../../state/useOperationRecords';
import { buildOperationsData } from './buildOperationsData';
import type { OperationsData } from './OperationsData';

export function useOperationsData(): OperationsData | null {
  const records = useOperationRecords();
  const categories = useCategories();
  return useMemo(
    () => buildOperationsData({ records, categories, today: localToday() }),
    [records, categories],
  );
}
