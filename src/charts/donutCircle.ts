import { DONUT_SHAPE } from './DONUT_SHAPE';
import { donutRadius } from './donutRadius';

const CENTER = DONUT_SHAPE.size / 2;

export function donutCircle(): { cx: number; cy: number; r: number; pathLength: number } {
  return { cx: CENTER, cy: CENTER, r: donutRadius(), pathLength: 100 };
}
