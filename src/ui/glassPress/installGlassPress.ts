import { GlassPressController } from './GlassPressController';

type Binding = [target: Window | Document, type: string, handler: (event: Event) => void];

export function installGlassPress(): () => void {
  const bindings = glassBindings(new GlassPressController());
  toggle(bindings, true);
  return () => {
    toggle(bindings, false);
  };
}

function toggle(bindings: readonly Binding[], on: boolean): void {
  bindings.forEach(([target, type, handler]) => {
    if (on) target.addEventListener(type, handler, { passive: true });
    else target.removeEventListener(type, handler);
  });
}

function glassBindings({ start, move, release }: GlassPressController): Binding[] {
  return [
    [document, 'pointerdown', start],
    [window, 'pointermove', move],
    [window, 'pointerup', release],
    [window, 'pointercancel', release],
    [window, 'blur', release],
  ];
}
