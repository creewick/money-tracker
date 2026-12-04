import { hiddenRecurringState } from './hiddenRecurringState';
import { savePlanBook } from './savePlanBook';

export function hideRecurring(merchantKey: string): void {
  const hidden = hiddenRecurringState.get();
  if (merchantKey === '' || hidden.includes(merchantKey)) return;
  hiddenRecurringState.set([...hidden, merchantKey]);
  savePlanBook();
}
