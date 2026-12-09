import type { TrendsData } from '../../domain/trends/TrendsData';
import type { GlassCardProps } from '../../ui/GlassCard/GlassCardProps';
import { trendCard } from './trendCard';
import type { TrendsCardContext } from './TrendsCardContext';

export function subjectTrendCards(
  data: TrendsData | null,
  subject: string,
  ctx: TrendsCardContext,
): GlassCardProps[] {
  const own = (data?.all ?? []).filter((trend) => trend.categoryId === subject);
  return [...own].sort((a, b) => b.impact - a.impact).map((trend) => trendCard(trend, ctx));
}
