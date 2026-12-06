import { foodAngle } from '../../../charts/foodAngle';
import { foodSideOf } from '../../../charts/foodSideOf';
import { CARD_HUES } from './CARD_HUES';

export function foodGlow(share: number): { hue: number; warm: boolean } {
  const out = foodSideOf(foodAngle(share)) === 'delivery';
  return { hue: out ? CARD_HUES.foodOut : CARD_HUES.foodHome, warm: out };
}
