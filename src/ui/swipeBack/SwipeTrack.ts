import type { SwipeAxis } from './SwipeAxis';
import type { SwipePoint } from './SwipePoint';

export type SwipeTrack = { start: SwipePoint; last: SwipePoint; velocity: number; axis: SwipeAxis };
