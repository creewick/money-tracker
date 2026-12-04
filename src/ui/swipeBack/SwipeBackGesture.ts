import { advanceSwipeTrack } from './advanceSwipeTrack';
import { shouldDismissSwipe } from './shouldDismissSwipe';
import type { SwipePoint } from './SwipePoint';
import type { SwipeTrack } from './SwipeTrack';
import type { SwipeView } from './SwipeView';

export class SwipeBackGesture {
  private track: SwipeTrack | null = null;
  private dismissed = false;
  private readonly view: SwipeView;

  constructor(view: SwipeView) {
    this.view = view;
  }

  begin(point: SwipePoint): void {
    this.cancel();
    if (!this.dismissed) this.track = { start: point, last: point, velocity: 0, axis: 'pending' };
  }

  move(point: SwipePoint): boolean {
    if (this.track === null || this.track.axis === 'other') return false;
    this.track = advanceSwipeTrack(this.track, point);
    if (this.track.axis !== 'back') return false;
    this.view.drag(offsetOf(this.track));
    return true;
  }

  end(): void {
    const track = this.track;
    this.track = null;
    if (track?.axis !== 'back') return;
    const release = { offset: offsetOf(track), width: this.view.width(), velocity: track.velocity };
    this.dismissed = shouldDismissSwipe(release);
    if (this.dismissed) this.view.dismiss();
    else this.view.settle();
  }

  cancel(): void {
    if (this.track?.axis === 'back') this.view.settle();
    this.track = null;
  }
}

function offsetOf({ start, last }: SwipeTrack): number {
  return Math.max(0, last.x - start.x);
}
