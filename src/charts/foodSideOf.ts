import type { FoodSide } from './FoodSide';

export function foodSideOf(angle: number): FoodSide {
  return angle < 0 ? 'delivery' : 'groceries';
}
