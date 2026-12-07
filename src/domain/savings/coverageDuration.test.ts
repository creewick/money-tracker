import { describe, expect, it } from 'vitest';
import { coverageDuration } from './coverageDuration';

describe('coverageDuration', () => {
  it('counts months below a year', () => {
    expect(coverageDuration(11.9)).toEqual({ value: '11,9', unit: 'мес.' });
  });

  it('counts years from twelve months', () => {
    expect(coverageDuration(12)).toEqual({ value: '1', unit: 'год' });
    expect(coverageDuration(18)).toEqual({ value: '1,5', unit: 'год' });
    expect(coverageDuration(24)).toEqual({ value: '2', unit: 'года' });
    expect(coverageDuration(30)).toEqual({ value: '2,5', unit: 'года' });
    expect(coverageDuration(66)).toEqual({ value: '5,5', unit: 'лет' });
    expect(coverageDuration(60)).toEqual({ value: '5', unit: 'лет' });
  });
});
