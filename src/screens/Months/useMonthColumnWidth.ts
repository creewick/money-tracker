import { useMemo } from 'react';
import { formatAmount } from '../../domain/format/formatAmount';
import type { CategoryMonthRow } from '../../domain/monthly/CategoryMonthRow';
import { measureTextWidth } from '../../ui/measureTextWidth';

const MIN_COLUMN_WIDTH = 48;
const BREATHING = 1.05;
const ROW_FONT = '400 17px -apple-system, system-ui, sans-serif';

export function useMonthColumnWidth(rows: readonly CategoryMonthRow[]): number {
  return useMemo(() => {
    const values = rows.flatMap((row) => [row.now, row.average ?? 0]);
    const widths = values.map((value) => measureTextWidth(formatAmount(value), ROW_FONT));
    return Math.ceil(Math.max(MIN_COLUMN_WIDTH, ...widths) * BREATHING) + 2;
  }, [rows]);
}
