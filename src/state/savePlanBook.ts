import { storage } from '../app/storage';
import { savePlans } from '../data/savePlans';
import { hiddenRecurringState } from './hiddenRecurringState';
import { plansSaveQueue } from './plansSaveQueue';
import { plansState } from './plansState';

export function savePlanBook(): void {
  const book = { plans: plansState.get(), hidden: hiddenRecurringState.get() };
  plansSaveQueue.push(() => savePlans(storage, book));
}
