import { useMemo } from 'react';
import type { Category } from '../domain/categories/Category';
import { effectiveCategories } from '../domain/categories/effectiveCategories';
import { categorySettingsState } from './categorySettingsState';
import { useValueStore } from './useValueStore';

export function useCategories(): readonly Category[] {
  const settings = useValueStore(categorySettingsState);
  return useMemo(() => effectiveCategories(settings), [settings]);
}
