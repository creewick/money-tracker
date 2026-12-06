import { FOOD_CATEGORY_IDS } from '../../domain/food/FOOD_CATEGORY_IDS';
import type { FoodFigures } from '../../domain/food/FoodFigures';
import type { Category } from '../../domain/categories/Category';
import { formatAmount } from '../../domain/format/formatAmount';
import type { ColumnItem } from '../../ui/Columns/ColumnItem';
import { categoryLookup } from '../../ui/categoryLookup';
import { paletteStyle } from '../../ui/paletteStyle';

const PARTS = [
  { key: 'groceries', label: 'Продукты', id: FOOD_CATEGORY_IDS.groceries },
  { key: 'delivery', label: 'Доставка', id: FOOD_CATEGORY_IDS.delivery },
  { key: 'restaurants', label: 'Рестораны', id: FOOD_CATEGORY_IDS.restaurants },
] as const;

export function foodColumns(food: FoodFigures, categories: readonly Category[]): ColumnItem[] {
  const lookup = categoryLookup(categories);
  return PARTS.map(({ key, label, id }) => ({
    key,
    label,
    value: formatAmount(food[key]),
    unit: '₸',
    tint: paletteStyle(lookup(id).color),
  }));
}
