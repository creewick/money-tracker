import { useMemo } from 'react';
import { formatAmount } from '../../domain/format/formatAmount';
import type { CategoryMonthRow } from '../../domain/monthly/CategoryMonthRow';
import { fitColumnWidth } from '../../ui/fitColumnWidth';
import { measureHeadLabels } from '../../ui/measureHeadLabels';
import { measureTextWidth } from '../../ui/measureTextWidth';
import { rowFont } from '../../ui/rowFont';

const HEAD_LABELS = ['В среднем'];

export function useMonthColumnWidth(rows: readonly CategoryMonthRow[]): number {
  return useMemo(() => {
    const values = rows.flatMap((row) => [row.now, row.average ?? 0]);
    const widths = values.map((value) => measureTextWidth(formatAmount(value), rowFont()));
    return fitColumnWidth([...widths, ...measureHeadLabels(HEAD_LABELS)]);
  }, [rows]);
}
