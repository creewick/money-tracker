import type { Trend } from '../../domain/trends/Trend';
import type { GlassCardProps } from '../../ui/GlassCard/GlassCardProps';
import { trendBadge } from './trendBadge';

export function trendHead(trend: Trend, title: string): GlassCardProps {
  return { id: `${trend.kind}-${trend.categoryId}`, title, badge: trendBadge(trend) };
}
