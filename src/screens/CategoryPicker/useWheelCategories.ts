import { useState } from 'react';
import { BELOW_LINE_CATEGORY_IDS } from '../../domain/categories/BELOW_LINE_CATEGORY_IDS';
import { orderForPicker } from '../../domain/categories/orderForPicker';
import { UNCATEGORIZED } from '../../domain/categories/UNCATEGORIZED';
import { useCategories } from '../../state/useCategories';
import { categoryLookup } from '../../ui/categoryLookup';

type WheelCategories = { items: string[]; below: readonly string[]; label: (id: string) => string };

const isInGrid = (id: string): boolean =>
  id !== UNCATEGORIZED && !BELOW_LINE_CATEGORY_IDS.includes(id);

export function useWheelCategories(currentId: string, amount: number): WheelCategories {
  const categories = useCategories();
  const [openedWith] = useState({ currentId, amount });
  const items = orderForPicker(categories, openedWith)
    .map((c) => c.id)
    .filter(isInGrid);
  const lookup = categoryLookup(categories);
  return { items, below: BELOW_LINE_CATEGORY_IDS, label: (id) => lookup(id).name };
}
