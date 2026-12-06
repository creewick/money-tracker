import { useMemo } from 'react';
import { useNavigation } from '../../app/useNavigation';
import type { GlassCardProps } from '../../ui/GlassCard/GlassCardProps';
import { useCategories } from '../../state/useCategories';
import { trendCards } from './trendCards';
import { useTrendsData } from './useTrendsData';

export function useTrendCards(): readonly GlassCardProps[] {
  const trends = useTrendsData();
  const categories = useCategories();
  const { open } = useNavigation();
  return useMemo(() => trendCards(trends, { categories, open }), [trends, categories, open]);
}
