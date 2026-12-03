import { useMemo } from 'react';
import type { OperationRecord } from '../../domain/search/OperationRecord';
import type { SearchQuery } from '../../domain/search/SearchQuery';
import { searchRecords } from '../../domain/search/searchRecords';
import { useCategories } from '../../state/useCategories';
import { useOperationRecords } from '../../state/useOperationRecords';
import { categoryLookup } from '../../ui/categoryLookup';

export function useFoundRecords(query: SearchQuery): OperationRecord[] {
  const records = useOperationRecords();
  const categories = useCategories();
  return useMemo(() => {
    const nameOf = (id: string): string => categoryLookup(categories)(id).name;
    return searchRecords(records, query, nameOf);
  }, [records, categories, query]);
}
