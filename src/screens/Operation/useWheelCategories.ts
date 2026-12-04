import { useMemo, useState } from 'react';
import { useCategories } from '../../state/useCategories';
import { wheelCategories } from './wheelCategories';

export function useWheelCategories(currentId: string): ReturnType<typeof wheelCategories> {
  const categories = useCategories();
  const [openedWithId] = useState(currentId);
  return useMemo(() => wheelCategories(categories, openedWithId), [categories, openedWithId]);
}
