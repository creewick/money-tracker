import type { Period } from './Period';
import { previousPeriod } from './previousPeriod';

export function periodAgo(period: Period): string {
  return period.kind === 'year' ? `в ${previousPeriod(period).id} году` : 'в прошлом месяце';
}
