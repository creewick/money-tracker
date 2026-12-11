import type { CardDrag } from '../../../domain/summaryLayout/CardDrag';
import { allowedSizes } from '../../../domain/summaryLayout/allowedSizes';
import { fitCardSize } from '../../../domain/summaryLayout/fitCardSize';
import { nextCardSize } from '../../../domain/summaryLayout/nextCardSize';
import { sizeAfterDrag } from '../../../domain/summaryLayout/sizeAfterDrag';
import { stretchBox } from '../../../domain/summaryLayout/stretchBox';
import { hapticSelection } from '../../../telegram/hapticSelection';
import { applyCardSize } from './applyCardSize';
import { CARD_GAP_PX } from './CARD_GAP_PX';
import { cardStepOf } from './cardStepOf';
import { RESIZE_TAP_DISTANCE_PX } from './RESIZE_TAP_DISTANCE_PX';
import type { ResizeStart } from './ResizeStart';
import type { ResizeTarget } from './ResizeTarget';

export class ResizeGesture {
  private start: ResizeStart | null = null;
  private target: ResizeTarget | null = null;

  configure(target: ResizeTarget): void {
    this.target = target;
  }

  readonly props = {
    onPointerDown: (event: React.PointerEvent<HTMLElement>): void => {
      this.begin(event);
    },
    onPointerMove: (event: React.PointerEvent<HTMLElement>): void => {
      this.move(event);
    },
    onPointerUp: (): void => {
      this.end();
    },
    onPointerCancel: (): void => {
      this.start = null;
      this.target?.onGhost(null);
    },
  };

  private begin(event: React.PointerEvent<HTMLElement>): void {
    event.stopPropagation();
    event.currentTarget.setPointerCapture(event.pointerId);
    const rect = this.target?.frameRect();
    if (this.target === null || rect === undefined) return;
    const { size } = this.target;
    const step = cardStepOf(rect, size);
    const box = { left: rect.left, top: rect.top, width: rect.width, height: rect.height };
    this.start = { x: event.clientX, y: event.clientY, size, next: size, step, box, moved: false };
  }

  private move(event: React.PointerEvent<HTMLElement>): void {
    const from = this.start;
    if (from === null) return;
    const drag = { dx: event.clientX - from.x, dy: event.clientY - from.y };
    const moved = from.moved || Math.hypot(drag.dx, drag.dy) > RESIZE_TAP_DISTANCE_PX;
    this.start = { ...from, moved };
    if (moved) this.show(this.start, drag);
  }

  private show(from: ResizeStart, drag: CardDrag): void {
    const next = fitCardSize(this.target?.id ?? '', sizeAfterDrag(from.size, drag, from.step));
    if (next !== from.next) hapticSelection();
    this.start = { ...from, next };
    const box = stretchBox(from.box, drag, { step: from.step, gap: CARD_GAP_PX });
    this.target?.onGhost({ box, base: from.box });
  }

  private end(): void {
    const from = this.start;
    this.start = null;
    if (from === null || this.target === null) return;
    this.target.onGhost(null);
    const size = from.moved ? from.next : nextCardSize(from.size, allowedSizes(this.target.id));
    if (size !== from.size) applyCardSize(this.target.id, size);
  }
}
