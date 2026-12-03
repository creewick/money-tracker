const HOLD_MS = 200;
const MOVE_TOLERANCE = 8;
const CLICK_GUARD_MS = 400;

export class HoldScrub {
  scrubbing = false;
  private guard = false;
  private timer = 0;
  private start: { x: number; y: number } | null = null;
  private pick: (clientX: number) => void = () => undefined;

  setPick(pick: (clientX: number) => void): void {
    this.pick = pick;
  }

  readonly onStart = (event: TouchEvent): void => {
    this.stop();
    const touch = event.touches[0];
    if (touch === undefined || event.touches.length > 1) return;
    this.start = { x: touch.clientX, y: touch.clientY };
    this.timer = window.setTimeout(() => {
      this.begin(touch.clientX);
    }, HOLD_MS);
  };

  readonly onMove = (event: TouchEvent): void => {
    const touch = event.touches[0];
    if (touch === undefined) return;
    if (this.scrubbing) this.follow(event, touch.clientX);
    else if (this.movedAway(touch)) window.clearTimeout(this.timer);
  };

  readonly onEnd = (): void => {
    this.stop();
    window.setTimeout(() => {
      this.guard = false;
    }, CLICK_GUARD_MS);
  };

  readonly onPointerDown = (): void => {
    this.guard = false;
  };

  readonly onPointerMove = (event: PointerEvent): void => {
    if (event.pointerType === 'touch' || event.buttons !== 1) return;
    this.guard = true;
    this.pick(event.clientX);
  };

  takeClickGuard(): boolean {
    const guarded = this.guard;
    this.guard = false;
    return guarded;
  }

  private begin(clientX: number): void {
    this.scrubbing = true;
    this.guard = true;
    this.pick(clientX);
  }

  private follow(event: TouchEvent, clientX: number): void {
    event.preventDefault();
    this.pick(clientX);
  }

  private movedAway(touch: Touch): boolean {
    if (this.start === null) return false;
    return Math.hypot(touch.clientX - this.start.x, touch.clientY - this.start.y) > MOVE_TOLERANCE;
  }

  private stop(): void {
    window.clearTimeout(this.timer);
    this.scrubbing = false;
  }
}
