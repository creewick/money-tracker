import type { FoodSettings } from '../../domain/food/FoodSettings';
import { toggleFoodSide } from '../../domain/food/toggleFoodSide';
import { updateFoodSettings } from '../../state/updateFoodSettings';
import { hapticSelection } from '../../telegram/hapticSelection';

type Change = { settings: FoodSettings; categoryId: string; side: 'home' | 'out' };

export function changeFoodSide({ settings, categoryId, side }: Change): void {
  hapticSelection();
  updateFoodSettings(toggleFoodSide(settings, { categoryId, side }));
}
