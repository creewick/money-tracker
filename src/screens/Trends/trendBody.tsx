import type { Trend } from '../../domain/trends/Trend';
import type { GlassCardProps } from '../../ui/GlassCard/GlassCardProps';
import { TrendFigures } from './TrendFigures';

export function trendBody(trend: Trend): GlassCardProps {
  return { children: <TrendFigures trend={trend} />, artShape: 'none' };
}
