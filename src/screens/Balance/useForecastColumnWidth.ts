import { useMemo } from 'react';
import type { CategoryForecastList } from '../../domain/forecast/CategoryForecastList';
import { formatAmount } from '../../domain/format/formatAmount';
import { measureTextWidth } from '../../ui/measureTextWidth';

const MIN_COLUMN_WIDTH = 48;
const BREATHING = 1.05;
const ROW_FONT = '400 17px -apple-system, system-ui, sans-serif';

export function useForecastColumnWidth(lists: readonly CategoryForecastList[]): number {
  return useMemo(() => {
    const values = lists.flatMap((list) => [list.fact, list.total]);
    const widths = values.map((value) => measureTextWidth(formatAmount(value), ROW_FONT));
    return Math.ceil(Math.max(MIN_COLUMN_WIDTH, ...widths) * BREATHING) + 2;
  }, [lists]);
}
