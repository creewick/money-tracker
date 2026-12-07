import { UNCATEGORIZED } from '../domain/categories/UNCATEGORIZED';
import type { TipFacts } from '../domain/tips/TipFacts';
import { accountsState } from './accountsState';
import { useOperationRecords } from './useOperationRecords';
import { useValueStore } from './useValueStore';

export function useTipFacts(): TipFacts {
  const accounts = useValueStore(accountsState).length;
  const records = useOperationRecords();
  const own = accounts === 0 ? [] : records;
  const unsorted = own.filter((record) => record.categoryId === UNCATEGORIZED).length;
  return { accounts, operations: own.length, unsorted };
}
