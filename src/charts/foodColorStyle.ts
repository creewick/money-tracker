import type { CSSProperties } from 'react';
import type { FoodColors } from '../ui/FoodColors';

export function foodColorStyle(colors: FoodColors): CSSProperties {
  return {
    '--food-groceries': colors.groceries,
    '--food-delivery': colors.delivery,
    '--food-restaurants': colors.restaurants,
  };
}
