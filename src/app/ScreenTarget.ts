import type { MonthKind } from '../domain/monthly/MonthKind';
import type { YearTopic } from '../domain/year/YearTopic';
import type { SearchChip } from '../domain/search/SearchChip';

export type ScreenTarget =
  | { name: 'account'; accountId: string }
  | { name: 'balance' }
  | { name: 'category'; categoryId: string }
  | { name: 'categories' }
  | { name: 'debts' }
  | { name: 'food' }
  | { name: 'foodSettings' }
  | { name: 'incomeExpense' }
  | { name: 'changePasscode' }
  | { name: 'merchants' }
  | { name: 'merchant'; merchantKey: string }
  | { name: 'subjectTrends'; subject: string }
  | { name: 'months'; kind: MonthKind }
  | { name: 'operations' }
  | { name: 'operation'; accountId: string; operationKey: string }
  | { name: 'payday' }
  | { name: 'plan'; planId: string }
  | { name: 'planned' }
  | { name: 'rule' }
  | { name: 'savings' }
  | { name: 'search'; chips: readonly SearchChip[] }
  | { name: 'settings' }
  | { name: 'yearTopic'; topic: YearTopic; year: string };
