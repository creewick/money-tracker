import { useMemo } from 'react';
import type { CategoryForecastList } from '../../domain/forecast/CategoryForecastList';
import { formatAmount } from '../../domain/format/formatAmount';
import { fitColumnWidth } from '../../ui/fitColumnWidth';
import { measureHeadLabels } from '../../ui/measureHeadLabels';
import { measureTextWidth } from '../../ui/measureTextWidth';
import { rowFont } from '../../ui/rowFont';

const HEAD_LABELS = ['Факт', 'Прогноз'];

export function useForecastColumnWidth(lists: readonly CategoryForecastList[]): number {
  return useMemo(() => {
    const values = lists.flatMap((list) => [list.fact, list.total]);
    const widths = values.map((value) => measureTextWidth(formatAmount(value), rowFont()));
    return fitColumnWidth([...widths, ...measureHeadLabels(HEAD_LABELS)]);
  }, [lists]);
}
