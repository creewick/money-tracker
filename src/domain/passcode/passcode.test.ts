import { describe, expect, it } from 'vitest';
import { appendDigit } from './appendDigit';
import { formatLockoutWait } from './formatLockoutWait';
import { lockoutDelay } from './lockoutDelay';
import { lockoutMessage } from './lockoutMessage';
import { MINUTE_MS } from './MINUTE_MS';
import { NO_LOCKOUT } from './NO_LOCKOUT';
import { registerFailure } from './registerFailure';
import { remainingLockout } from './remainingLockout';
import { shouldRelock } from './shouldRelock';

const NOW = 1_000_000;

describe('lockoutDelay', () => {
  it('lets four mistakes pass and then waits longer and longer', () => {
    expect([1, 4].map(lockoutDelay)).toEqual([0, 0]);
    expect([5, 6, 7, 8].map(lockoutDelay)).toEqual([1, 5, 15, 60].map((m) => m * MINUTE_MS));
    expect(lockoutDelay(20)).toBe(60 * MINUTE_MS);
  });
});

describe('registerFailure', () => {
  it('counts mistakes and locks from the fifth one', () => {
    const four = [1, 2, 3, 4].reduce((lockout) => registerFailure(lockout, NOW), NO_LOCKOUT);
    expect(four).toEqual({ failures: 4, until: 0 });
    expect(registerFailure(four, NOW)).toEqual({ failures: 5, until: NOW + MINUTE_MS });
  });
});

describe('remainingLockout', () => {
  it('is the time left until the lock ends and never negative', () => {
    const lockout = { failures: 5, until: NOW + MINUTE_MS };
    expect(remainingLockout(lockout, NOW)).toBe(MINUTE_MS);
    expect(remainingLockout(lockout, NOW + 2 * MINUTE_MS)).toBe(0);
    expect(remainingLockout(NO_LOCKOUT, NOW)).toBe(0);
  });
});

describe('formatLockoutWait', () => {
  it('rounds the wait up to whole minutes', () => {
    expect(formatLockoutWait(1)).toBe('Попробуйте через 1 мин');
    expect(formatLockoutWait(4 * MINUTE_MS + 1)).toBe('Попробуйте через 5 мин');
  });
});

describe('shouldRelock', () => {
  it('locks again once the app was away long enough', () => {
    const away = { hiddenAt: NOW, now: NOW + 5 * MINUTE_MS };
    expect(shouldRelock({ ...away, lockAfter: 5 })).toBe(true);
    expect(shouldRelock({ ...away, lockAfter: 15 })).toBe(false);
    expect(shouldRelock({ ...away, lockAfter: 0 })).toBe(true);
  });

  it('never locks again when asked only on launch', () => {
    expect(shouldRelock({ hiddenAt: 0, now: NOW, lockAfter: null })).toBe(false);
  });
});

describe('appendDigit', () => {
  it('adds digits up to the code length', () => {
    expect(appendDigit('12', '3')).toBe('123');
    expect(appendDigit('1234', '5')).toBe('1234');
  });
});

describe('lockoutMessage', () => {
  it('says nothing before mistakes, counts them, then shows the wait', () => {
    expect(lockoutMessage(NO_LOCKOUT, NOW)).toBeNull();
    expect(lockoutMessage({ failures: 2, until: 0 }, NOW)).toBe('2 неудачные попытки');
    expect(lockoutMessage({ failures: 5, until: NOW + MINUTE_MS }, NOW)).toBe(
      'Попробуйте через 1 мин',
    );
  });
});
