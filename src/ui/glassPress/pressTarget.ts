import { GLASS_PRESS } from './GLASS_PRESS';
import type { PressShape } from './PressShape';
import { resist } from './resist';

type Press = { width: number; height: number; swell: number; dx: number; dy: number };

export function pressTarget({ width, height, swell, dx, dy }: Press): PressShape {
  const ex = Math.abs(resist(dx, GLASS_PRESS.stretchX));
  const ey = Math.abs(resist(dy, GLASS_PRESS.stretchY));
  const scaleX = (swell * (width + ex - GLASS_PRESS.squeeze * ey)) / width;
  const scaleY = (swell * (height + ey - GLASS_PRESS.squeeze * ex)) / height;
  return [scaleX, scaleY, resist(dx, GLASS_PRESS.shiftX), resist(dy, GLASS_PRESS.shiftY)];
}
