import { useCallback, type RefObject } from 'react';
import type { MonthSwiperProps } from './MonthSwiperProps';
import { useSnapPages } from './useSnapPages';

type Pager = Pick<MonthSwiperProps, 'months' | 'selected' | 'onSelect'>;

export function useMonthPager(pager: Pager): RefObject<HTMLDivElement | null> {
  const { months, selected, onSelect } = pager;
  const selectAt = useCallback(
    (index: number) => {
      onSelect(months[index] ?? selected);
    },
    [months, selected, onSelect],
  );
  return useSnapPages(months.indexOf(selected), selectAt);
}
