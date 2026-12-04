import { describe, expect, it } from 'vitest';
import { plannedMonths } from './plannedMonths';
import { scheduleInputOf } from './scheduleInputOf';
import { testPlan } from './plans.testing';
import { unscheduledPlans } from './unscheduledPlans';

describe('plannedMonths', () => {
  it('три месяца назад и шесть вперёд', () => {
    const months = plannedMonths('2026-12-04');
    expect(months).toHaveLength(10);
    expect(months[0]).toBe('2026-09');
    expect(months.at(-1)).toBe('2027-06');
  });
});

describe('scheduleInputOf', () => {
  it('без выписок — только планы, отсчёт от сегодня', () => {
    const input = scheduleInputOf(null, [testPlan()], '2026-07-10');
    expect(input.last).toBe('2026-07-10');
    expect(input.model.plans).toHaveLength(1);
  });
});

describe('unscheduledPlans', () => {
  it('планы без дат в показанных месяцах', () => {
    const shown = testPlan({ id: 'a' });
    const later = testPlan({ id: 'b' });
    const item = {
      source: 'plan',
      date: '2026-07-10',
      amount: 1,
      categoryId: 'x',
      plan: shown,
      payment: null,
    } as const;
    expect(unscheduledPlans([shown, later], [item])).toEqual([later]);
  });
});
