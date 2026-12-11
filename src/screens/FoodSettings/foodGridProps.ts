import type { CategoryGridProps } from '../../ui/CategoryGrid/CategoryGridProps';
import { changeFoodSide } from './changeFoodSide';
import type { FoodGridSource } from './FoodGridSource';
import { renderFoodIcon } from './renderFoodIcon';

export function foodGridProps({ side, categories, settings }: FoodGridSource): CategoryGridProps {
  const names = new Map(categories.map((category) => [category.id, category.name]));
  const onSelect = (categoryId: string): void => {
    changeFoodSide({ settings, categoryId, side });
  };
  const label = (id: string): string => names.get(id) ?? id;
  const items = categories.map((category) => category.id);
  return { items, selected: '', chosen: settings[side], onSelect, label, render: renderFoodIcon };
}
