import { describe, expect, it } from 'vitest';
import { chosenLockAfter } from './chosenLockAfter';
import { PASSCODE } from './PASSCODE';

describe('chosenLockAfter', () => {
  it('keeps asking only on launch', () => {
    expect(chosenLockAfter({ lockAfter: null })).toBeNull();
  });

  it('keeps the chosen minutes', () => {
    expect(chosenLockAfter({ lockAfter: 0 })).toBe(0);
  });

  it('falls back to the default without a vault', () => {
    expect(chosenLockAfter(null)).toBe(PASSCODE.defaultLockAfterMinutes);
  });
});
