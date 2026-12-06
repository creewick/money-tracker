import type { CSSProperties } from 'react';
import { GAUGE_MOTION } from './GAUGE_MOTION';
import { GAUGE_SHAPE } from './GAUGE_SHAPE';

const HALF_TURN_DEGREES = 180;
const ARC_PER_DEGREE = (GAUGE_SHAPE.radius * Math.PI) / HALF_TURN_DEGREES;
const WHOLE_SWEEP = 2 * GAUGE_SHAPE.sweep;

export const GAUGE_CSS: CSSProperties = {
  '--center': `${String(GAUGE_SHAPE.size / 2)}px`,
  '--sweep': GAUGE_SHAPE.sweep,
  '--whole': WHOLE_SWEEP,
  '--arc-k': ARC_PER_DEGREE,
  '--arc-length': ARC_PER_DEGREE * WHOLE_SWEEP,
  '--rise': `${String(GAUGE_MOTION.rise)}s`,
  '--settle': `${String(GAUGE_MOTION.settle)}s`,
  '--hue-from': GAUGE_SHAPE.hueFrom,
  '--hue-span': GAUGE_SHAPE.hueSpan,
};
