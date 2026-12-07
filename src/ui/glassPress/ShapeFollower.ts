import { applyShape } from './applyShape';
import { approachShape } from './approachShape';
import { GLASS_PRESS } from './GLASS_PRESS';
import type { PressShape } from './PressShape';

export class ShapeFollower {
  private shape: PressShape = GLASS_PRESS.restShape;
  private target: PressShape = GLASS_PRESS.restShape;
  private frame: number;
  private time = performance.now();

  private readonly style: CSSStyleDeclaration;

  constructor(style: CSSStyleDeclaration) {
    this.style = style;
    style.setProperty('transition', 'none');
    this.frame = requestAnimationFrame(this.tick);
  }

  aim(target: PressShape): void {
    this.target = target;
  }

  stop(): void {
    cancelAnimationFrame(this.frame);
  }

  private readonly tick = (now: number): void => {
    const share = 1 - Math.exp(-Math.max(0, now - this.time) / GLASS_PRESS.followMs);
    this.shape = approachShape(this.shape, this.target, share);
    this.time = now;
    applyShape(this.style, this.shape);
    this.frame = requestAnimationFrame(this.tick);
  };
}
