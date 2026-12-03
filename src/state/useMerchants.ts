import { useMemo } from 'react';
import type { MerchantSummary } from '../domain/merchants/MerchantSummary';
import { summarizeMerchants } from '../domain/merchants/summarizeMerchants';
import { useOperationRecords } from './useOperationRecords';

export function useMerchants(): readonly MerchantSummary[] {
  const records = useOperationRecords();
  return useMemo(() => summarizeMerchants(records), [records]);
}
