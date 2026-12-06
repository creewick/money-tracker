import { useMemo } from 'react';
import type { MonthData } from '../../domain/monthly/MonthData';
import { pageData } from '../../domain/monthly/pageData';
import type { MonthsViewProps } from './MonthsViewProps';

export function usePageData({ data, page, span }: MonthsViewProps): MonthData[] {
  return useMemo(() => pageData(data.byMonth, page, span), [data.byMonth, page, span]);
}
