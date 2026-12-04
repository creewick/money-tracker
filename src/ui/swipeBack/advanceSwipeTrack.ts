import { lockSwipeAxis } from './lockSwipeAxis';
import type { SwipePoint } from './SwipePoint';
import type { SwipeTrack } from './SwipeTrack';

export function advanceSwipeTrack(track: SwipeTrack, point: SwipePoint): SwipeTrack {
  const { start, last, axis } = track;
  const elapsed = point.time - last.time;
  const velocity = elapsed > 0 ? (point.x - last.x) / elapsed : track.velocity;
  const locked = axis === 'pending' ? lockSwipeAxis(point.x - start.x, point.y - start.y) : axis;
  return { start, last: point, velocity, axis: locked };
}
