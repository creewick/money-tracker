import { prefersLessMotion } from '../prefersLessMotion';
import { SWIPE_BACK } from './SWIPE_BACK';
import type { SwipePhase } from './SwipePhase';
import { swipeShade } from './swipeShade';
import type { SwipeView } from './SwipeView';

export class SwipeLayerView implements SwipeView {
  private timer = 0;
  private readonly element: HTMLElement;
  private readonly onDismiss: () => void;

  constructor(element: HTMLElement, onDismiss: () => void) {
    this.element = element;
    this.onDismiss = onDismiss;
  }

  width(): number {
    return this.element.clientWidth;
  }

  drag(offset: number): void {
    window.clearTimeout(this.timer);
    this.show('drag', offset);
  }

  settle(): void {
    this.show('settle', 0);
    this.after(() => {
      this.show('rest', 0);
    });
  }

  dismiss(): void {
    this.show('dismiss', this.width());
    this.after(this.onDismiss);
  }

  stop(): void {
    window.clearTimeout(this.timer);
  }

  private show(phase: SwipePhase, offset: number): void {
    this.element.dataset.swipe = phase;
    this.element.style.setProperty('--swipe-offset', `${String(offset)}px`);
    this.element.style.setProperty('--swipe-shade', String(swipeShade(offset, this.width())));
  }

  private after(action: () => void): void {
    const delay = prefersLessMotion() ? 0 : SWIPE_BACK.settleMs;
    this.element.style.setProperty('--swipe-duration', `${String(delay)}ms`);
    window.clearTimeout(this.timer);
    this.timer = window.setTimeout(action, delay);
  }
}
