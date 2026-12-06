import type { MonthData } from './MonthData';

type Flow = { fact: number; total: number; rows?: [string, number][] };

export function monthData(month: string, income: Flow, expense: Flow): MonthData {
  const list = (kind: 'income' | 'expense', { fact, total, rows = [] }: Flow) => ({
    kind,
    fact,
    total,
    rows: rows.map(([categoryId, amount]) => ({ categoryId, fact: amount, total: amount })),
  });
  const lists = [list('income', income), list('expense', expense)];
  return { month, has: true, past: true, categories: { past: true, lists } };
}

export function ongoing(data: MonthData): MonthData {
  return { ...data, past: false, categories: { ...data.categories, past: false } };
}
