import type { Lockout } from './Lockout';
import { lockoutDelay } from './lockoutDelay';

export function registerFailure(lockout: Lockout, now: number): Lockout {
  const failures = lockout.failures + 1;
  const delay = lockoutDelay(failures);
  return { failures, until: delay > 0 ? now + delay : 0 };
}
