import { merchantKeyOfSubject } from '../../domain/trends/merchantKeyOfSubject';
import { periodChip } from '../../domain/search/periodChip';
import type { SearchChip } from '../../domain/search/SearchChip';
import type { Trend } from '../../domain/trends/Trend';
import { TRENDS } from '../../domain/trends/TRENDS';
import { trendDate } from './trendDate';

const WHOLE_PERIOD_ONLY = new Set<string>([TRENDS.total, TRENDS.income, TRENDS.savings]);

export function trendChips(trend: Trend, name: string): SearchChip[] {
  const { kind, categoryId, month } = trend;
  if (kind === 'weekday') return [periodChip(trendDate(trend), false)];
  const period = periodChip(`${month}-01`, true);
  if (WHOLE_PERIOD_ONLY.has(categoryId)) return [period];
  const merchant = merchantKeyOfSubject(categoryId);
  const kindOfChip = merchant === null ? 'category' : 'merchant';
  return [period, { kind: kindOfChip, id: merchant ?? categoryId, label: name }];
}
