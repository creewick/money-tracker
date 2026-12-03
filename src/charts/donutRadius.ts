import { DONUT_SHAPE } from './DONUT_SHAPE';

const EDGE = 2;

export function donutRadius(): number {
  return DONUT_SHAPE.size / 2 - EDGE - DONUT_SHAPE.stroke / 2;
}
