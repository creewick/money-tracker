import type { SearchChip } from '../domain/search/SearchChip';

export type Screen =
  | { name: 'account'; accountId: string }
  | { name: 'category'; categoryId: string }
  | { name: 'categories' }
  | { name: 'merchants' }
  | { name: 'search'; chips: readonly SearchChip[] };
