import { describe, expect, it } from 'vitest';
import { sumByDay } from './sumByDay';

describe('sumByDay', () => {
  it('adds up amounts of the same day in date order', () => {
    const rows = [
      { date: '2030-03-02', amount: 0.1 },
      { date: '2030-03-01', amount: 5 },
      { date: '2030-03-02', amount: 0.2 },
    ];
    expect(sumByDay(rows)).toEqual([
      { date: '2030-03-01', value: 5 },
      { date: '2030-03-02', value: 0.3 },
    ]);
  });
});
