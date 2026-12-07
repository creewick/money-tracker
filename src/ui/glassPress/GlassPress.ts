import { GLASS_PRESS } from './GLASS_PRESS';
import { pressTarget } from './pressTarget';
import { ShapeFollower } from './ShapeFollower';

export class GlassPress {
  private readonly element: HTMLElement;
  private readonly origin: { x: number; y: number };
  private readonly swell: number;
  private readonly follower: ShapeFollower;

  constructor(element: HTMLElement, event: PointerEvent) {
    this.element = element;
    this.origin = { x: event.clientX, y: event.clientY };
    this.swell = Math.min(GLASS_PRESS.maxSwell, 1 + GLASS_PRESS.swellPx / element.offsetWidth);
    this.follower = new ShapeFollower(element.style);
    this.aim(event);
  }

  aim(event: PointerEvent): void {
    const { offsetWidth: width, offsetHeight: height } = this.element;
    const delta = { dx: event.clientX - this.origin.x, dy: event.clientY - this.origin.y };
    this.follower.aim(pressTarget({ width, height, swell: this.swell, ...delta }));
  }

  release(): void {
    this.follower.stop();
    const { style } = this.element;
    style.setProperty('transition', GLASS_PRESS.spring);
    style.removeProperty('scale');
    style.removeProperty('transform');
  }
}
