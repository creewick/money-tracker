import { describe, expect, it } from 'vitest';
import { shiftToWorkday } from './shiftToWorkday';

describe('shiftToWorkday', () => {
  it('moves a day off before or after it', () => {
    expect(shiftToWorkday({ laterOnDayOff: false }, '2030-03-02')).toBe('2030-03-01');
    expect(shiftToWorkday({ laterOnDayOff: true }, '2030-03-02')).toBe('2030-03-04');
  });
});
