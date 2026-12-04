import type { LockAfter } from './LockAfter';
import { MINUTE_MS } from './MINUTE_MS';

type Absence = { hiddenAt: number; now: number; lockAfter: LockAfter };

export function shouldRelock({ hiddenAt, now, lockAfter }: Absence): boolean {
  if (lockAfter === null) return false;
  return now - hiddenAt >= lockAfter * MINUTE_MS;
}
