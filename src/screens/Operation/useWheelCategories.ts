import { useMemo } from 'react';
import { useCategories } from '../../state/useCategories';
import { wheelCategories } from './wheelCategories';

export function useWheelCategories(currentId: string): ReturnType<typeof wheelCategories> {
  const categories = useCategories();
  return useMemo(() => wheelCategories(categories, currentId), [categories, currentId]);
}
