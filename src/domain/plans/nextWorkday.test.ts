import { describe, expect, it } from 'vitest';
import { nextWorkday } from './nextWorkday';

describe('nextWorkday', () => {
  it('keeps a working day and skips a weekend', () => {
    expect(nextWorkday('2030-03-05')).toBe('2030-03-05');
    expect(nextWorkday('2030-03-02')).toBe('2030-03-04');
  });
});
