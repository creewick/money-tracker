import type { MonthsPaging } from './MonthsPaging';

export function isNearPage(
  { pages, page }: Pick<MonthsPaging, 'pages' | 'page'>,
  from: string,
): boolean {
  return Math.abs(pages.indexOf(from) - pages.indexOf(page)) <= 1;
}
