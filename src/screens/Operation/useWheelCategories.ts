import { useState } from 'react';
import { orderForPicker } from '../../domain/categories/orderForPicker';
import { useCategories } from '../../state/useCategories';
import { categoryLookup } from '../../ui/categoryLookup';

type WheelCategories = { ids: string[]; nameOf: (id: string) => string };

export function useWheelCategories(currentId: string, amount: number): WheelCategories {
  const categories = useCategories();
  const [openedWith] = useState({ currentId, amount });
  const ids = orderForPicker(categories, openedWith).map((c) => c.id);
  const lookup = categoryLookup(categories);
  return { ids, nameOf: (id) => lookup(id).name };
}
