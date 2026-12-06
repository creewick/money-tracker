import type { Plan } from './Plan';

export const PLAN_DEFAULTS: Omit<Plan, 'id' | 'date'> = {
  name: '',
  amount: 0,
  categoryId: 'subscriptions',
  repeat: 'month',
  merchantKey: '',
  averaged: false,
  earlierOnDayOff: false,
  laterOnDayOff: false,
};
