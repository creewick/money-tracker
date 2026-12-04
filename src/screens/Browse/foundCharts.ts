import { CHART_PAGES, type ChartPage } from './CHART_PAGES';
import { matchesQuery } from './matchesQuery';

/** Страницы с графиками, в названии которых есть набранный текст; без текста — ни одной. */
export function foundCharts(text: string): ChartPage[] {
  return text.trim() === '' ? [] : CHART_PAGES.filter((page) => matchesQuery(page.title, text));
}
