import type { Plan } from '../domain/plans/Plan';
import { plansState } from './plansState';
import { savePlanBook } from './savePlanBook';

type Plans = readonly Plan[];

export function updatePlans(change: (plans: Plans) => Plans): void {
  plansState.set(change(plansState.get()));
  savePlanBook();
}
