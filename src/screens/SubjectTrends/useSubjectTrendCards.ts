import { useMemo } from 'react';
import type { GlassCardProps } from '../../ui/GlassCard/GlassCardProps';
import { subjectTrendCards } from '../Trends/subjectTrendCards';
import { useTrendsCardContext } from '../Trends/useTrendsCardContext';
import { useTrendsData } from '../Trends/useTrendsData';

export function useSubjectTrendCards(subject: string): readonly GlassCardProps[] {
  const data = useTrendsData();
  const { categories, merchants, open } = useTrendsCardContext();
  return useMemo(
    () => subjectTrendCards(data, subject, { categories, merchants, open }),
    [data, subject, categories, merchants, open],
  );
}
