import { useMemo } from 'react';
import { formatMoney } from '../../domain/format/formatMoney';
import type { CategoryAmount } from '../../domain/summary/CategoryAmount';
import { measureTextWidth } from '../../ui/measureTextWidth';

const MIN_COLUMN_WIDTH = 48;
const BREATHING = 1.05;
const ROW_FONT = '400 17px -apple-system, system-ui, sans-serif';

export function useAmountColumnWidth(rows: readonly CategoryAmount[]): number {
  return useMemo(() => {
    const widths = rows.map((row) => measureTextWidth(formatMoney(row.amount), ROW_FONT));
    return Math.ceil(Math.max(MIN_COLUMN_WIDTH, ...widths) * BREATHING) + 2;
  }, [rows]);
}
