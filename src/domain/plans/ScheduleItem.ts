import type { RecurringPayment } from '../forecast/RecurringPayment';
import type { Plan } from './Plan';
import type { PlanPayment } from './PlanPayment';

export type ScheduleItem =
  | {
      source: 'plan';
      date: string;
      amount: number;
      categoryId: string;
      plan: Plan;
      payment: PlanPayment | null;
    }
  | {
      source: 'history';
      date: string;
      amount: number;
      categoryId: string;
      merchantKey: string;
      name: string;
      payment: RecurringPayment;
      varies: boolean;
    };
