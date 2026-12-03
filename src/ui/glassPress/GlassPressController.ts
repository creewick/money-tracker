import { GlassPress } from './GlassPress';
import { glassElementOf } from './glassElementOf';

export class GlassPressController {
  private press: GlassPress | null = null;

  readonly start = (event: Event): void => {
    const element = glassElementOf(event);
    if (element === null || !(event instanceof PointerEvent)) return;
    this.release();
    this.press = new GlassPress(element, event);
  };

  readonly move = (event: Event): void => {
    if (event instanceof PointerEvent && event.isPrimary) this.press?.aim(event);
  };

  readonly release = (): void => {
    this.press?.release();
    this.press = null;
  };
}
