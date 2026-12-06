import { useState } from 'react';
import type { MonthKind } from '../../domain/monthly/MonthKind';
import type { MonthSpan } from '../../domain/monthly/MonthSpan';
import { TWO_COLUMNS_QUERY } from '../../ui/TWO_COLUMNS_QUERY';
import { useMediaQuery } from '../../ui/useMediaQuery';
import type { MonthsData } from './MonthsData';
import type { MonthsViewProps } from './MonthsViewProps';
import { useMonthsPaging } from './useMonthsPaging';

export function useMonthsView(data: MonthsData, kind: MonthKind): MonthsViewProps {
  const [span, setSpan] = useState<MonthSpan>('half');
  const paging = useMonthsPaging(data, span);
  return { kind, data, span, setSpan, ...paging, wide: useMediaQuery(TWO_COLUMNS_QUERY) };
}
