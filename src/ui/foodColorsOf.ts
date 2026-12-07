import type { Category } from '../domain/categories/Category';
import { FOOD_CATEGORY_IDS } from '../domain/food/FOOD_CATEGORY_IDS';
import { categoryLookup } from './categoryLookup';
import type { FoodColors } from './FoodColors';
import { paletteCss } from './paletteCss';

export function foodColorsOf(categories: readonly Category[]): FoodColors {
  const lookup = categoryLookup(categories);
  const css = (id: string): string => paletteCss(lookup(id).color);
  const { groceries, delivery, restaurants } = FOOD_CATEGORY_IDS;
  return { groceries: css(groceries), delivery: css(delivery), restaurants: css(restaurants) };
}
