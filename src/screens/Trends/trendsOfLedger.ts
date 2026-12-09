import { buildTrends } from '../../domain/trends/buildTrends';
import type { TrendsData } from '../../domain/trends/TrendsData';
import { trendsInputOf } from './trendsInputOf';
import type { TrendsSource } from './TrendsSource';

export function trendsOfLedger(source: TrendsSource): TrendsData | null {
  if (source.data === null) return null;
  return buildTrends(trendsInputOf(source, source.data));
}
