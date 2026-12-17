import { collectTrends } from './collectTrends';
import { findBigPurchase } from './findBigPurchase';
import { findTrendsFrame } from './findTrendsFrame';
import { merchantParents } from './merchantParents';
import { rankTrends } from './rankTrends';
import { sourcesOf } from './sourcesOf';
import type { TrendsData } from './TrendsData';
import type { TrendsInput } from './TrendsInput';
import { withCounted } from './withCounted';

export function buildTrends(input: TrendsInput): TrendsData | null {
  const frame = findTrendsFrame(input.records, input.last);
  if (frame === null) return null;
  const sources = sourcesOf(input, frame);
  const all = collectTrends(sources).map((trend) => withCounted(trend, sources));
  const trends = rankTrends(all, merchantParents(sources.purchases));
  const { month } = frame;
  return { month, big: findBigPurchase(sources), trends, all };
}
