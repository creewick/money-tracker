import type { Screen } from '../../app/Screen';

export type ChartArt = 'balance' | 'operations' | 'planned' | 'categories';
export type ChartPage = { art: ChartArt; title: string; screen: Screen };

/** Страницы с графиками: показываются в «Обзоре» и находятся поиском по названию. */
export const CHART_PAGES: readonly ChartPage[] = [
  { art: 'balance', title: 'Баланс', screen: { name: 'balance' } },
  { art: 'operations', title: 'Операции', screen: { name: 'operations' } },
  { art: 'planned', title: 'Планы', screen: { name: 'planned' } },
  { art: 'categories', title: 'Категории', screen: { name: 'categories' } },
];
