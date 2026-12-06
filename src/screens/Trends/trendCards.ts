import type { TrendsData } from '../../domain/trends/TrendsData';
import type { GlassCardProps } from '../../ui/GlassCard/GlassCardProps';
import { bigPurchaseCard } from './bigPurchaseCard';
import { trendCard } from './trendCard';
import type { TrendsCardContext } from './TrendsCardContext';

export function trendCards(data: TrendsData | null, ctx: TrendsCardContext): GlassCardProps[] {
  if (data === null) return [];
  const big = data.big === null ? [] : [bigPurchaseCard(data.big, ctx)];
  return [...big, ...data.trends.map((trend) => trendCard(trend, ctx))];
}
