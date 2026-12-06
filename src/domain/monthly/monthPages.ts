import { addMonths } from '../dates/addMonths';
import { MONTHS_IN_SPAN } from './MONTHS_IN_SPAN';
import type { MonthSpan } from './MonthSpan';
import { pageStart } from './pageStart';

export function monthPages(span: MonthSpan, first: string, last: string): string[] {
  const size = MONTHS_IN_SPAN[span];
  const pages: string[] = [];
  for (let page = pageStart(first, size); page <= last; page = addMonths(page, size)) {
    pages.push(page);
  }
  return pages;
}
