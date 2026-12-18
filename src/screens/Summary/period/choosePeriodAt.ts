import type { Period } from '../../../domain/period/Period';
import { choosePeriod } from '../../../state/choosePeriod';
import { closeTips } from '../../../state/closeTips';

export function choosePeriodAt(periods: readonly Period[], index: number): void {
  const found = periods[index];
  if (found === undefined) return;
  closeTips(['period']);
  choosePeriod(found);
}
