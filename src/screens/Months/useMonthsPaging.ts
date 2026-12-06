import { useState } from 'react';
import type { MonthSpan } from '../../domain/monthly/MonthSpan';
import type { MonthsData } from './MonthsData';
import type { MonthsPaging } from './MonthsPaging';
import { useMonthPages } from './useMonthPages';
import { usePageSelection } from './usePageSelection';

type Chosen = { span: MonthSpan; page: string };

export function useMonthsPaging(data: MonthsData, span: MonthSpan): MonthsPaging {
  const pages = useMonthPages(data, span);
  const [chosen, setChosen] = useState<Chosen | null>(null);
  const kept = chosen?.span === span && pages.includes(chosen.page) ? chosen.page : null;
  const page = kept ?? pages.at(-1) ?? data.first;
  const setPage = (next: string): void => {
    setChosen({ span, page: next });
  };
  return { pages, page, setPage, ...usePageSelection(`${span}|${page}`) };
}
