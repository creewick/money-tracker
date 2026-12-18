import { previousMonth } from '../dates/previousMonth';
import type { Period } from './Period';

export function previousPeriod({ kind, id }: Period): Period {
  return kind === 'year' ? { kind, id: String(Number(id) - 1) } : { kind, id: previousMonth(id) };
}
