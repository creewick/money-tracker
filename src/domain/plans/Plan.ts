import type { PlanRepeat } from './PlanRepeat';

export type Plan = {
  id: string;
  name: string;
  amount: number;
  categoryId: string;
  repeat: PlanRepeat;
  date: string;
  merchantKey: string;
  averaged: boolean;
  earlierOnDayOff: boolean;
  laterOnDayOff: boolean;
};
