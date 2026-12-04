import type { LockAfter } from './LockAfter';

export type LockAfterOption = { minutes: LockAfter; label: string };

export const LOCK_AFTER_OPTIONS: readonly LockAfterOption[] = [
  { minutes: 0, label: 'Сразу' },
  { minutes: 1, label: 'Через 1 мин' },
  { minutes: 5, label: 'Через 5 мин' },
  { minutes: 15, label: 'Через 15 мин' },
  { minutes: 60, label: 'Через 1 ч' },
  { minutes: null, label: 'Только при запуске' },
];
