import { effectiveCategories } from '../categories/effectiveCategories';
import { EMPTY_CATEGORY_SETTINGS } from '../categories/EMPTY_CATEGORY_SETTINGS';
import type { OperationRecord } from '../search/OperationRecord';

export const categories = effectiveCategories(EMPTY_CATEGORY_SETTINGS);
export const HISTORY = ['2026-07', '2026-08', '2026-09'];
export const MONTH = '2026-10';
export const LAST = '2026-10-20';

export function on(month: string, day: number): string {
  return `${month}-${String(day).padStart(2, '0')}`;
}

export function spend(date: string, amount: number, categoryId: string): OperationRecord {
  const key = `${date}|${categoryId}|${String(amount)}|${String(Math.random())}`;
  const operation = {
    key,
    date,
    amount: -amount,
    type: 'buy',
    merchant: 'TEST SHOP',
    note: '',
  } as const;
  return { operation, accountId: 'TEST', categoryId, merchantKey: 'buy:TEST SHOP' };
}

export function shop(record: OperationRecord, merchant: string): OperationRecord {
  const operation = { ...record.operation, merchant };
  return { ...record, operation, merchantKey: `buy:${merchant}` };
}

export function repeated(
  month: string,
  count: number,
  [amount, id]: [number, string],
): OperationRecord[] {
  return Array.from({ length: count }, (_, i) => spend(on(month, i + 1), amount, id));
}

export function inEveryMonth(make: (month: string) => OperationRecord[]): OperationRecord[] {
  return [...HISTORY, MONTH].flatMap(make);
}

export function earn(date: string, amount: number): OperationRecord {
  const key = `${date}|salary|${String(amount)}|${String(Math.random())}`;
  const operation = {
    key,
    date,
    amount,
    type: 'topup',
    merchant: 'TEST EMPLOYER',
    note: '',
  } as const;
  return { operation, accountId: 'TEST', categoryId: 'salary', merchantKey: 'topup:TEST EMPLOYER' };
}
