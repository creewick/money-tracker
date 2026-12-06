import { useMemo } from 'react';
import { monthOf } from '../../domain/dates/monthOf';
import { monthPages } from '../../domain/monthly/monthPages';
import type { MonthSpan } from '../../domain/monthly/MonthSpan';
import type { MonthsData } from './MonthsData';

export function useMonthPages({ first, today }: MonthsData, span: MonthSpan): string[] {
  return useMemo(() => monthPages(span, first, monthOf(today)), [span, first, today]);
}
