import { GAUGE_SHAPE } from './GAUGE_SHAPE';
import { GAUGE_TOP } from './GAUGE_TOP';

export const GAUGE_MARK_SHAPE = {
  cx: GAUGE_TOP.x,
  cy: GAUGE_TOP.y,
  r: GAUGE_SHAPE.markRadius,
} as const;
