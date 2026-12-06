import { changeSize } from '../../domain/trends/changeSize';
import { NBSP } from '../../domain/format/NBSP';
import type { Trend } from '../../domain/trends/Trend';
import { NOTHING_WORDS, STEADY_BADGE } from './TREND_TEXTS';

export function trendBadge({ steady, change, kind }: Trend): string {
  if (steady) return STEADY_BADGE;
  const arrow = change > 0 ? '↗' : '↘';
  return `${arrow}${NBSP}${changeSize(change, NOTHING_WORDS[kind])}`;
}
