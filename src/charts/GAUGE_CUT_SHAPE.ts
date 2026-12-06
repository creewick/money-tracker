import { GAUGE_SHAPE } from './GAUGE_SHAPE';
import { GAUGE_TOP } from './GAUGE_TOP';

const CUT_RADIUS = GAUGE_SHAPE.markRadius + GAUGE_SHAPE.markGap;

export const GAUGE_CUT_SHAPE = { cx: GAUGE_TOP.x, cy: GAUGE_TOP.y, r: CUT_RADIUS } as const;
