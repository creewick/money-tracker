import { useState } from 'react';
import type { MonthSpan } from '../../domain/monthly/MonthSpan';
import type { MonthsPaging } from './MonthsPaging';
import type { MonthsPagingSource } from './MonthsPagingSource';
import { useMonthPages } from './useMonthPages';
import { usePageSelection } from './usePageSelection';

type Chosen = { span: MonthSpan; page: string };

export function useMonthsPaging(source: MonthsPagingSource, span: MonthSpan): MonthsPaging {
  const pages = useMonthPages(source, span);
  const [chosen, setChosen] = useState<Chosen | null>(null);
  const kept = chosen?.span === span && pages.includes(chosen.page) ? chosen.page : null;
  const page = kept ?? pages.at(-1) ?? source.first;
  const setPage = (next: string): void => {
    setChosen({ span, page: next });
  };
  return { pages, page, setPage, ...usePageSelection(`${span}|${page}`) };
}
