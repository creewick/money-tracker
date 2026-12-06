import type { Screen } from '../../app/Screen';
import { periodChip } from '../../domain/search/periodChip';
import type { Trend } from '../../domain/trends/Trend';
import { TRENDS } from '../../domain/trends/TRENDS';

export function trendScreen({ categoryId, month }: Trend, name: string): Screen {
  const period = periodChip(`${month}-01`, true);
  if (categoryId === TRENDS.total) return { name: 'search', chips: [period] };
  return { name: 'search', chips: [period, { kind: 'category', id: categoryId, label: name }] };
}
