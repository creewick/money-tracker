import { monthOf } from '../dates/monthOf';
import type { Period } from './Period';

export function currentPeriod(today: string): Period {
  return { kind: 'month', id: monthOf(today) };
}
