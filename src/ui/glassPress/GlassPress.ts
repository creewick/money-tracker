import { applyShape } from './applyShape';
import { easeShape } from './easeShape';
import { GLASS_PRESS } from './GLASS_PRESS';
import type { PressShape } from './PressShape';
import { pressTarget } from './pressTarget';

const REST: PressShape = [1, 1, 0, 0];

export class GlassPress {
  private readonly element: HTMLElement;
  private readonly origin: { x: number; y: number };
  private readonly swell: number;
  private shape: PressShape = REST;
  private target: PressShape = REST;
  private frame = 0;

  constructor(element: HTMLElement, event: PointerEvent) {
    this.element = element;
    this.origin = { x: event.clientX, y: event.clientY };
    this.swell = Math.min(GLASS_PRESS.maxSwell, 1 + GLASS_PRESS.swellPx / element.offsetWidth);
    this.element.style.setProperty('transition', 'none');
    this.aim(event);
    this.frame = requestAnimationFrame(this.step);
  }

  aim(event: PointerEvent): void {
    const { offsetWidth: width, offsetHeight: height } = this.element;
    const delta = { dx: event.clientX - this.origin.x, dy: event.clientY - this.origin.y };
    this.target = pressTarget({ width, height, swell: this.swell, ...delta });
  }

  release(): void {
    cancelAnimationFrame(this.frame);
    const { style } = this.element;
    style.setProperty('transition', GLASS_PRESS.spring);
    style.removeProperty('scale');
    style.removeProperty('transform');
  }

  private readonly step = (): void => {
    this.shape = easeShape(this.shape, this.target);
    applyShape(this.element.style, this.shape);
    this.frame = requestAnimationFrame(this.step);
  };
}
