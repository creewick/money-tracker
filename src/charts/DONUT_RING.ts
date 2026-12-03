import { DONUT_SHAPE } from './DONUT_SHAPE';
import { donutRadius } from './donutRadius';

export const DONUT_RING = {
  outer: donutRadius() + DONUT_SHAPE.stroke / 2,
  inner: donutRadius() - DONUT_SHAPE.stroke / 2,
  corner: DONUT_SHAPE.stroke / 2,
} as const;
