import type { Screen } from '../../app/Screen';

export type ChartArt =
  | 'balance'
  | 'operations'
  | 'planned'
  | 'categories'
  | 'incomeExpense'
  | 'income'
  | 'expense'
  | 'net'
  | 'rule'
  | 'savings'
  | 'food'
  | 'payday'
  | 'debts';
export type ChartPage = { art: ChartArt; title: string; screen: Screen };

/** Страницы с графиками: показываются в «Обзоре» и находятся поиском по названию. */
export const CHART_PAGES: readonly ChartPage[] = [
  { art: 'balance', title: 'Баланс', screen: { name: 'balance' } },
  { art: 'operations', title: 'Операции', screen: { name: 'operations' } },
  { art: 'planned', title: 'Планы', screen: { name: 'planned' } },
  { art: 'categories', title: 'Категории', screen: { name: 'categories' } },
  { art: 'incomeExpense', title: 'Доходы и расходы', screen: { name: 'incomeExpense' } },
  { art: 'income', title: 'Доходы', screen: { name: 'months', kind: 'income' } },
  { art: 'expense', title: 'Расходы', screen: { name: 'months', kind: 'expense' } },
  { art: 'net', title: 'Баланс', screen: { name: 'months', kind: 'net' } },
  { art: 'rule', title: '50/30/20', screen: { name: 'rule' } },
  { art: 'food', title: 'Питание', screen: { name: 'food' } },
  { art: 'savings', title: 'Накопления', screen: { name: 'savings' } },
  { art: 'payday', title: 'До зарплаты', screen: { name: 'payday' } },
  { art: 'debts', title: 'Долги', screen: { name: 'debts' } },
];
