import { TrendBars } from '../../charts/TrendBars';
import type { Trend } from '../../domain/trends/Trend';
import type { GlassCardProps } from '../../ui/GlassCard/GlassCardProps';
import { TrendFigures } from './TrendFigures';

export function trendBody(trend: Trend, color: string): GlassCardProps {
  return {
    children: <TrendFigures trend={trend} />,
    art: <TrendBars {...trend} color={color} />,
    artShape: 'fit',
  };
}
