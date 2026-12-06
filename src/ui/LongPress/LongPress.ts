import type { PressFire } from './PressFire';

const MOVE_TOLERANCE = 10;

export class LongPress {
  private timer: number | null = null;
  private start: { x: number; y: number } | null = null;
  private fired = false;
  private delay = 0;
  private fire: (press: PressFire) => void = () => undefined;

  configure(delay: number, fire: (press: PressFire) => void): void {
    this.delay = delay;
    this.fire = fire;
  }

  readonly props = {
    onPointerDown: (event: React.PointerEvent): void => {
      this.begin(event);
    },
    onPointerMove: (event: React.PointerEvent): void => {
      this.move(event);
    },
    onPointerUp: (): void => {
      this.cancel();
    },
    onPointerCancel: (): void => {
      this.cancel();
    },
    onClickCapture: (event: React.MouseEvent): void => {
      this.swallowClick(event);
    },
    onContextMenu: (event: React.MouseEvent): void => {
      if (this.fired) event.preventDefault();
    },
  };

  private begin(event: React.PointerEvent): void {
    this.cancel();
    this.fired = false;
    const press = { pointerId: event.pointerId, x: event.clientX, y: event.clientY };
    this.start = press;
    this.timer = window.setTimeout(() => {
      this.fired = true;
      this.fire(press);
    }, this.delay);
  }

  private move(event: React.PointerEvent): void {
    if (this.start === null) return;
    const far = Math.hypot(event.clientX - this.start.x, event.clientY - this.start.y);
    if (far > MOVE_TOLERANCE) this.cancel();
  }

  private swallowClick(event: React.MouseEvent): void {
    if (!this.fired) return;
    this.fired = false;
    event.stopPropagation();
    event.preventDefault();
  }

  private cancel(): void {
    if (this.timer !== null) window.clearTimeout(this.timer);
    this.timer = null;
    this.start = null;
  }
}
