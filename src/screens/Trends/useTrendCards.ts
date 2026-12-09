import { useMemo } from 'react';
import type { GlassCardProps } from '../../ui/GlassCard/GlassCardProps';
import { trendCards } from './trendCards';
import { useTrendsCardContext } from './useTrendsCardContext';
import { useTrendsData } from './useTrendsData';

export function useTrendCards(): readonly GlassCardProps[] {
  const trends = useTrendsData();
  const { categories, merchants, open } = useTrendsCardContext();
  return useMemo(
    () => trendCards(trends, { categories, merchants, open }),
    [trends, categories, merchants, open],
  );
}
