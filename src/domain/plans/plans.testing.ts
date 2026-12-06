import type { Plan } from './Plan';

export function testPlan(draft: Partial<Plan> = {}): Plan {
  return {
    id: 'p1',
    name: 'TEST RENT',
    amount: -100_000,
    categoryId: 'home',
    repeat: 'month',
    date: '2026-01-10',
    merchantKey: 'TEST SHOP',
    averaged: false,
    earlierOnDayOff: false,
    laterOnDayOff: false,
    ...draft,
  };
}
