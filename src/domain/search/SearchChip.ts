import type { PeriodSearchChip } from './PeriodSearchChip';

export type SearchChip =
  | { kind: 'category'; id: string; label: string }
  | { kind: 'account'; id: string; label: string }
  | { kind: 'merchant'; id: string; label: string }
  | PeriodSearchChip;
