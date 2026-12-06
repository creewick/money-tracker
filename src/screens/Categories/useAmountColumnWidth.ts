import { useMemo } from 'react';
import type { CategoryAmount } from '../../domain/summary/CategoryAmount';
import { amountColumnWidth } from '../../ui/amountColumnWidth';

export function useAmountColumnWidth(rows: readonly CategoryAmount[]): number {
  return useMemo(() => amountColumnWidth(rows.map((row) => row.amount)), [rows]);
}
