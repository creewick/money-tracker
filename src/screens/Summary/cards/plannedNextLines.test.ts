import { describe, expect, it } from 'vitest';
import type { ScheduleItem } from '../../../domain/plans/ScheduleItem';
import { testPlan } from '../../../domain/plans/plans.testing';
import { plannedNextLines } from './plannedNextLines';

const item = (name: string, date: string): ScheduleItem => ({
  source: 'plan',
  date,
  amount: 100,
  categoryId: 'home',
  plan: testPlan({ name }),
  payment: null,
});

describe('plannedNextLines', () => {
  it('takes the first payments with their names', () => {
    const lines = plannedNextLines([item('A', '2026-12-12'), item('B', '2026-12-13')], 1);
    expect(lines).toEqual([{ name: 'A', date: '2026-12-12', amount: 100, categoryId: 'home' }]);
  });

  it('has nothing without payments', () => {
    expect(plannedNextLines([], 3)).toEqual([]);
  });
});
