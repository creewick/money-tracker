import type { MonthsViewProps } from './MonthsViewProps';

export function isNearPage({ pages, page }: MonthsViewProps, from: string): boolean {
  return Math.abs(pages.indexOf(from) - pages.indexOf(page)) <= 1;
}
