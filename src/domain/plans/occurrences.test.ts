import { describe, expect, it } from 'vitest';
import { baseOccurrences } from './baseOccurrences';
import { isDayOff } from './isDayOff';
import { monthStep } from './monthStep';
import { planOccurrences } from './planOccurrences';
import { previousWorkday } from './previousWorkday';
import { testPlan } from './plans.testing';
import { weeklyDates } from './weeklyDates';

describe('isDayOff / previousWorkday', () => {
  it('выходные и праздники Казахстана — нерабочие', () => {
    expect(isDayOff('2026-03-07')).toBe(true);
    expect(isDayOff('2026-01-01')).toBe(true);
    expect(isDayOff('2026-07-07')).toBe(false);
  });

  it('с праздника в понедельник платёж уходит на пятницу', () => {
    expect(previousWorkday('2026-07-06')).toBe('2026-07-03');
    expect(previousWorkday('2026-07-07')).toBe('2026-07-07');
  });
});

describe('baseOccurrences', () => {
  it('каждый месяц, с переносом на последний день короткого месяца', () => {
    const plan = testPlan({ date: '2026-01-31' });
    expect(baseOccurrences(plan, { from: '2026-01-01', to: '2026-03-31' })).toEqual([
      '2026-01-31',
      '2026-02-28',
      '2026-03-31',
    ]);
  });

  it('до первой даты платежей нет', () => {
    const plan = testPlan({ date: '2026-03-10' });
    expect(baseOccurrences(plan, { from: '2026-01-01', to: '2026-02-28' })).toEqual([]);
  });

  it('каждый год — раз в двенадцать месяцев', () => {
    const plan = testPlan({ repeat: 'year', date: '2025-02-15' });
    expect(baseOccurrences(plan, { from: '2025-03-01', to: '2027-03-01' })).toEqual([
      '2026-02-15',
      '2027-02-15',
    ]);
  });

  it('каждую неделю и один раз', () => {
    const weekly = testPlan({ repeat: 'week', date: '2026-01-05' });
    expect(baseOccurrences(weekly, { from: '2026-01-10', to: '2026-01-26' })).toEqual([
      '2026-01-12',
      '2026-01-19',
      '2026-01-26',
    ]);
    const once = testPlan({ repeat: 'once', date: '2026-01-05' });
    expect(baseOccurrences(once, { from: '2026-01-06', to: '2026-01-31' })).toEqual([]);
  });

  it('weeklyDates и monthStep', () => {
    expect(weeklyDates('2026-01-01', { from: '2026-01-01', to: '2026-01-08' })).toEqual([
      '2026-01-01',
      '2026-01-08',
    ]);
    expect(monthStep('2025-02-15', '2026-02')).toBe(12);
  });
});

describe('planOccurrences', () => {
  it('выходной — платить раньше', () => {
    const plan = testPlan({ date: '2026-03-08', earlierOnDayOff: true });
    expect(planOccurrences(plan, { from: '2026-03-01', to: '2026-04-30' })).toEqual([
      '2026-03-06',
      '2026-04-08',
    ]);
  });

  it('выходной — платить позже, в том числе в следующем месяце', () => {
    const plan = testPlan({ date: '2026-02-28', earlierOnDayOff: true, laterOnDayOff: true });
    expect(planOccurrences(plan, { from: '2026-03-01', to: '2026-03-31' })).toEqual([
      '2026-03-02',
      '2026-03-30',
    ]);
  });

  it('платёж, сдвинутый в прошлый месяц, попадает в него', () => {
    const plan = testPlan({ date: '2026-03-01', earlierOnDayOff: true });
    expect(planOccurrences(plan, { from: '2026-02-01', to: '2026-02-28' })).toEqual(['2026-02-27']);
  });
});

describe('new repeat steps', () => {
  const span = { from: '2030-01-01', to: '2030-12-31' };
  const dates = (repeat: 'biweek' | 'quarter' | 'halfyear'): string[] =>
    baseOccurrences({ repeat, date: '2030-01-15' }, span);

  it('biweek repeats every 14 days', () => {
    expect(dates('biweek').slice(0, 3)).toEqual(['2030-01-15', '2030-01-29', '2030-02-12']);
  });

  it('quarter repeats every 3 months on the same day', () => {
    expect(dates('quarter')).toEqual(['2030-01-15', '2030-04-15', '2030-07-15', '2030-10-15']);
  });

  it('halfyear repeats every 6 months', () => {
    expect(dates('halfyear')).toEqual(['2030-01-15', '2030-07-15']);
  });
});
