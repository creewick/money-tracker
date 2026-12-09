import type { Trend } from '../../domain/trends/Trend';
import type { GlassCardProps } from '../../ui/GlassCard/GlassCardProps';

export function trendHead(trend: Trend, title: string): GlassCardProps {
  return { id: `${trend.kind}-${trend.categoryId}`, title };
}
