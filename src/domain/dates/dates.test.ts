import { describe, expect, it } from 'vitest';
import { daysBetween } from './daysBetween';
import { lastMonths } from './lastMonths';
import { monthDatesUpTo } from './monthDatesUpTo';
import { previousMonth } from './previousMonth';
import { weekDates } from './weekDates';

describe('dates', () => {
  it('counts days between two dates', () => {
    expect(daysBetween('2026-11-28', '2026-12-03')).toBe(5);
  });

  it('starts the week on Monday', () => {
    expect(weekDates('2026-12-06')).toEqual([
      '2026-11-30',
      '2026-12-01',
      '2026-12-02',
      '2026-12-03',
      '2026-12-04',
      '2026-12-05',
      '2026-12-06',
    ]);
  });

  it('steps back over the new year', () => {
    expect(previousMonth('2026-01')).toBe('2025-12');
    expect(lastMonths('2026-02', 3)).toEqual(['2025-12', '2026-01', '2026-02']);
  });

  it('lists the month days up to a date, or the whole month for an earlier one', () => {
    expect(monthDatesUpTo('2026-11', '2026-11-03')).toEqual([
      '2026-11-01',
      '2026-11-02',
      '2026-11-03',
    ]);
    expect(monthDatesUpTo('2026-02', '2026-03-10')).toHaveLength(28);
  });
});
