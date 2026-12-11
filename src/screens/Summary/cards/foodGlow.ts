import { foodAngle } from '../../../charts/foodAngle';
import { foodSideOf } from '../../../charts/foodSideOf';
import { FOOD_PALETTE } from '../../../domain/food/FOOD_PALETTE';
import { findPaletteColor } from '../../../domain/palette/findPaletteColor';

type Glow = { hue: number; chroma: number; warm: boolean };

export function foodGlow(share: number): Glow {
  const out = foodSideOf(foodAngle(share)) === 'delivery';
  const { hue, chroma } = findPaletteColor(out ? FOOD_PALETTE.out : FOOD_PALETTE.home);
  return { hue, chroma, warm: out };
}
