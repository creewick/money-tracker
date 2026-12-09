import type { Screen } from '../../app/Screen';
import type { Trend } from '../../domain/trends/Trend';
import { trendChips } from './trendChips';

export function trendScreen(trend: Trend, name: string): Screen {
  return { name: 'search', chips: trendChips(trend, name) };
}
