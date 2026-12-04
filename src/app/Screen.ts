import type { SearchChip } from '../domain/search/SearchChip';

export type Screen =
  | { name: 'account'; accountId: string }
  | { name: 'balance' }
  | { name: 'category'; categoryId: string }
  | { name: 'categories' }
  | { name: 'changePasscode' }
  | { name: 'merchants' }
  | { name: 'operations' }
  | { name: 'operation'; accountId: string; operationKey: string }
  | { name: 'payday' }
  | { name: 'plan'; planId: string }
  | { name: 'planned' }
  | { name: 'search'; chips: readonly SearchChip[] }
  | { name: 'settings' };
