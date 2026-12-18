import type { Period } from '../domain/period/Period';
import { periodState } from './periodState';

export function choosePeriod(period: Period): void {
  periodState.set(period);
}
