import { SwipeBackGesture } from './SwipeBackGesture';
import { SwipeLayerView } from './SwipeLayerView';
import type { SwipeTouchListener } from './SwipeTouchListener';
import { swipeTouchListeners } from './swipeTouchListeners';

export function attachSwipeBack(surface: HTMLElement, onDismiss: () => void): () => void {
  const view = new SwipeLayerView(surface, onDismiss);
  const listeners = swipeTouchListeners(surface, new SwipeBackGesture(view));
  attach(surface, listeners);
  return () => {
    view.stop();
    detach(surface, listeners);
  };
}

function detach(surface: HTMLElement, listeners: readonly SwipeTouchListener[]): void {
  listeners.forEach(([type, handler]) => {
    surface.removeEventListener(type, handler);
  });
}

function attach(surface: HTMLElement, listeners: readonly SwipeTouchListener[]): void {
  listeners.forEach(([type, handler]) => {
    surface.addEventListener(type, handler, { passive: type !== 'touchmove' });
  });
}
