import { describe, expect, it } from 'vitest';
import { addMonths } from '../dates/addMonths';
import { formatAxisValue } from '../format/formatAxisValue';
import { bucketMarks } from './bucketMarks';
import { bucketTotals } from './bucketTotals';
import { chartPeriods } from './chartPeriods';
import { formatBucket } from './formatBucket';
import { formatPeriod } from './formatPeriod';
import { matchesOperationFilter } from './matchesOperationFilter';
import { niceTicks } from './niceTicks';
import { periodBuckets } from './periodBuckets';

const NB = ' ';

describe('chart periods', () => {
  it('cuts time into whole weeks from Monday and into calendar months, quarters, halves and years', () => {
    expect(chartPeriods('week', '2026-12-03', '2026-12-09')).toEqual([
      { from: '2026-11-30', to: '2026-12-06' },
      { from: '2026-12-07', to: '2026-12-13' },
    ]);
    expect(chartPeriods('quarter', '2026-11-15', '2027-01-02').map((p) => p.from)).toEqual([
      '2026-10-01',
      '2027-01-01',
    ]);
    expect(chartPeriods('half', '2026-03-01', '2026-03-01')).toEqual([
      { from: '2026-01-01', to: '2026-06-30' },
    ]);
    expect(chartPeriods('year', '2026-02-10', '2026-02-10')).toEqual([
      { from: '2026-01-01', to: '2026-12-31' },
    ]);
  });

  it('gives a bar a day for weeks and months, a week for quarters (cut to the period), a month for years', () => {
    expect(periodBuckets({ from: '2026-02-01', to: '2026-02-28' }, 'month')).toHaveLength(28);
    const quarter = periodBuckets({ from: '2026-10-01', to: '2026-12-31' }, 'quarter');
    expect(quarter[0]).toEqual({ from: '2026-10-01', to: '2026-10-04' });
    expect(quarter.at(-1)).toEqual({ from: '2026-12-28', to: '2026-12-31' });
    expect(periodBuckets({ from: '2026-01-01', to: '2026-12-31' }, 'year')[1]).toEqual({
      from: '2026-02-01',
      to: '2026-02-28',
    });
  });

  it('adds the days up into bars', () => {
    const byDay = new Map([
      ['2026-12-01', 100],
      ['2026-12-03', 50],
    ]);
    expect(
      bucketTotals(
        [
          { from: '2026-12-01', to: '2026-12-02' },
          { from: '2026-12-03', to: '2026-12-03' },
        ],
        byDay,
      ),
    ).toEqual([100, 50]);
  });

  it('keeps a bar at zero when refunds outweigh the spending', () => {
    const byDay = new Map([['2026-12-01', -100]]);
    expect(bucketTotals([{ from: '2026-12-01', to: '2026-12-02' }], byDay)).toEqual([0]);
  });

  it('names periods and bars as the header and the tip show them', () => {
    expect(formatPeriod({ from: '2026-11-30', to: '2026-12-06' }, 'week')).toBe(
      `30 ноября – 6 декабря 2026`,
    );
    expect(formatPeriod({ from: '2026-12-07', to: '2026-12-13' }, 'week')).toBe(
      '7–13 декабря 2026',
    );
    expect(formatPeriod({ from: '2026-10-01', to: '2026-12-31' }, 'quarter')).toBe(
      'Октябрь – декабрь 2026',
    );
    expect(formatBucket({ from: '2026-12-03', to: '2026-12-03' }, 'week')).toBe(
      `3${NB}декабря, чт`,
    );
    expect(formatBucket({ from: '2026-11-30', to: '2026-12-06' }, 'quarter')).toBe(
      '30 ноя – 6 дек',
    );
  });

  it('marks the axis: weekdays, Mondays of a month, months where a week starts one', () => {
    const week = periodBuckets({ from: '2026-11-30', to: '2026-12-06' }, 'week');
    expect(bucketMarks(week, 'week').map((m) => m?.text)).toEqual([
      'пн',
      'вт',
      'ср',
      'чт',
      'пт',
      'сб',
      'вс',
    ]);
    const month = bucketMarks(
      periodBuckets({ from: '2026-12-01', to: '2026-12-31' }, 'month'),
      'month',
    );
    expect(month.flatMap((m) => (m === null ? [] : [m.text]))).toEqual(['7', '14', '21', '28']);
  });

  it('rounds the scale to friendly steps and writes it short', () => {
    expect(niceTicks(23000)).toEqual([0, 10000, 20000, 30000]);
    expect(formatAxisValue(12500)).toBe('12,5к');
    expect(formatAxisValue(1_200_000)).toBe('1,2м');
    expect(addMonths('2026-11', 3)).toBe('2027-02');
  });

  it('filters operations: income, expenses, and the ones still to sort out', () => {
    expect(matchesOperationFilter('unsorted', 'expense', 'none')).toBe(true);
    expect(matchesOperationFilter('unsorted', 'expense', 'cafe')).toBe(false);
    expect(matchesOperationFilter('income', 'income', 'salary')).toBe(true);
  });
});

describe('periodSubtitle', () => {
  it('adds the average a day for weeks and months, counting days up to today', async () => {
    const { periodSubtitle } = await import('./periodSubtitle');
    const week = { from: '2026-11-30', to: '2026-12-06' };
    expect(periodSubtitle({ period: week, mode: 'week', total: 4000, today: '2026-12-03' })).toBe(
      `30 ноября – 6 декабря 2026 · 1${NB}000${NB}₸ в день`,
    );
    expect(
      periodSubtitle({
        period: { from: '2026-10-01', to: '2026-12-31' },
        mode: 'quarter',
        total: 1,
        today: '2026-12-03',
      }),
    ).toBe('Октябрь – декабрь 2026');
  });
});
