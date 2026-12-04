import { NBSP } from '../format/NBSP';
import { plural } from '../format/plural';
import { formatLockoutWait } from './formatLockoutWait';
import type { Lockout } from './Lockout';
import { remainingLockout } from './remainingLockout';

const FAILED = ['неудачная попытка', 'неудачные попытки', 'неудачных попыток'] as const;

export function lockoutMessage(lockout: Lockout, now: number): string | null {
  const remaining = remainingLockout(lockout, now);
  if (remaining > 0) return formatLockoutWait(remaining);
  if (lockout.failures === 0) return null;
  return `${String(lockout.failures)}${NBSP}${plural(lockout.failures, FAILED)}`;
}
